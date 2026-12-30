const STORAGE_KEY = "collage_id_blood_v3";

const DEFAULT_STATE = {
  theme: "dark",
  focusTrack: "utbk",
  liteMode: false,
  userName: "Pejuang Ujian",
  skdCategory: 0, // 0=Umum, 1=Cumlaude/Diaspora, 2=Disabilitas/Papua
  skdTarget: 311,
  examDate: "",
  skdSubtestTargets: { TWK: 65, TIU: 80, TKP: 166 },
  skdPackage: 1,
  completedLessons: [],
  quizHistory: [],
  wrongQuestionIds: [],
  answeredCorrectly: [],
  quickCheckPassed: [],
  weakSubtests: {},
  reviewQuestions: [],
  reviewSchedule: {},
  lastBySubtest: {},
  welcomeSeen: false,
  lastSeenVersion: "",
  likedReels: [],
  bookmarkedReels: [],
  bookmarkedLessons: [],
  pretestResults: {},
  seenReels: [],
  totalXp: 120,
  streakDays: 1,
  lastActiveDate: new Date().toISOString().slice(0, 10),
  dailyLog: { date: "", lessons: 0, quizzes: 0 }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const merged = { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    const today = new Date().toISOString().slice(0, 10);
    if (merged.lastActiveDate !== today) {
      const diff = Math.round((new Date(today) - new Date(merged.lastActiveDate)) / 86400000);
      merged.streakDays = diff === 1 ? (merged.streakDays || 1) + 1 : 1;
      merged.lastActiveDate = today;
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export const store = {
  state: loadState(),
  save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch {}
  },
  setTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    this.save();
  },
  toggleTheme() { this.setTheme(this.state.theme === "dark" ? "light" : "dark"); },
  setLiteMode(on) {
    this.state.liteMode = !!on;
    document.documentElement.setAttribute("data-lite", on ? "1" : "0");
    this.save();
  },
  toggleLiteMode() { this.setLiteMode(!this.state.liteMode); },
  setFocusTrack(trackId) { this.state.focusTrack = trackId; this.save(); },
  setSkdCategory(cat) { this.state.skdCategory = Number(cat) || 0; this.save(); },
  setSkdPackage(pkg) { this.state.skdPackage = Math.min(20, Math.max(1, Number(pkg) || 1)); this.save(); },
  setSkdTarget(val) { this.state.skdTarget = Math.min(550, Math.max(0, Math.round(Number(val) || 0))); this.save(); },
  setSkdSubtestTarget(sub, val) {
    const max = sub === "TIU" ? 175 : sub === "TKP" ? 225 : 150;
    const cur = this.state.skdSubtestTargets || { TWK: 65, TIU: 80, TKP: 166 };
    cur[sub] = Math.min(max, Math.max(0, Math.round(Number(val) || 0)));
    this.state.skdSubtestTargets = cur;
    this.save();
  },
  setUserName(name) { this.state.userName = (name || "Pejuang Ujian").trim().slice(0, 28); this.save(); },
  setExamDate(iso) { this.state.examDate = /^\d{4}-\d{2}-\d{2}$/.test(String(iso || "")) ? iso : ""; this.save(); },
  addXp(points) { this.state.totalXp = Math.max(0, (this.state.totalXp || 0) + points); this.save(); },
  toggleLessonComplete(lessonId) {
    const idx = this.state.completedLessons.indexOf(lessonId);
    if (idx === -1) { this.state.completedLessons.push(lessonId); this.addXp(60); this.bumpDaily("lessons"); }
    else this.state.completedLessons.splice(idx, 1);
    this.save();
  },
  bumpDaily(kind) {
    const today = new Date().toISOString().slice(0, 10);
    const log = this.state.dailyLog || { date: "", lessons: 0, quizzes: 0 };
    if (log.date !== today) { log.date = today; log.lessons = 0; log.quizzes = 0; }
    if (log[kind] != null) log[kind] += 1;
    this.state.dailyLog = log;
    this.save();
  },
  recordQuizResult(res) {
    this.state.quizHistory.unshift({ date: new Date().toISOString(), ...res });
    this.state.lastBySubtest = res.bySubtest || this.state.lastBySubtest || {};
    if (this.state.quizHistory.length > 30) this.state.quizHistory.pop();
    const mastered = new Set(this.state.answeredCorrectly);
    (res.correctIds || []).forEach((id) => mastered.add(id));
    this.state.answeredCorrectly = [...mastered];
    (res.missedSubtests || []).forEach((sub) => {
      this.state.weakSubtests[sub] = (this.state.weakSubtests[sub] || 0) + 1;
    });
    (res.missedIds || []).forEach((id) => {
      if (!this.state.wrongQuestionIds.includes(id)) this.state.wrongQuestionIds.push(id);
    });
    (res.correctIds || []).forEach((id) => {
      const wi = this.state.wrongQuestionIds.indexOf(id);
      if (wi !== -1) this.state.wrongQuestionIds.splice(wi, 1);
    });
    const earnedXp = (res.score || 0) * 25 + (res.accuracy >= 80 ? 50 : 15);
    this.bumpDaily("quizzes");
    this.addXp(earnedXp);
    return earnedXp;
  },
  queueReview(q) {
    if (!this.state.reviewQuestions.some((r) => r.id === q.id)) {
      this.state.reviewQuestions.push(q);
    }
    if (!this.state.reviewSchedule[q.id]) {
      this.state.reviewSchedule[q.id] = { box: 0, due: new Date().toISOString().slice(0, 10) };
    }
    this.save();
  },
  removeReview(id) {
    const idx = this.state.reviewQuestions.findIndex((r) => r.id === id);
    if (idx !== -1) {
      this.state.reviewQuestions.splice(idx, 1);
      delete this.state.reviewSchedule[id];
      this.save();
    }
  },
  gradeReview(id, correct) {
    const sched = this.state.reviewSchedule[id];
    if (!sched) return;
    const box = correct ? sched.box + 1 : 0;
    if (box >= 4) {
      this.removeReview(id);
      return;
    }
    const intervals = [1, 3, 7, 14];
    sched.box = box;
    sched.due = new Date(Date.now() + intervals[Math.max(box - 1, 0)] * 86400000).toISOString().slice(0, 10);
    this.save();
  },
  getDueReviews() {
    const today = new Date().toISOString().slice(0, 10);
    const sched = this.state.reviewSchedule || {};
    return this.state.reviewQuestions.filter((q) => !sched[q.id] || sched[q.id].due <= today);
  },
  clearReview() {
    this.state.reviewQuestions = [];
    this.state.reviewSchedule = {};
    this.save();
  },
  markVersionSeen(v) {
    this.state.lastSeenVersion = v;
    this.save();
  },
  markWelcomeSeen() {
    this.state.welcomeSeen = true;
    this.save();
  },
  toggleReelLike(id) {
    const idx = this.state.likedReels.indexOf(id);
    if (idx === -1) { this.state.likedReels.push(id); this.addXp(5); }
    else this.state.likedReels.splice(idx, 1);
    this.save();
  },
  markQuickCheckPassed(id) {
    if (this.state.quickCheckPassed.includes(id)) return false;
    this.state.quickCheckPassed.push(id);
    this.save();
    return true;
  },
  recordPretest(id, correct) {
    if (!this.state.pretestResults) this.state.pretestResults = {};
    if (id in this.state.pretestResults) return false;
    this.state.pretestResults[id] = !!correct;
    this.save();
    return true;
  },
  toggleLessonBookmark(id) {
    const idx = this.state.bookmarkedLessons.indexOf(id);
    if (idx === -1) this.state.bookmarkedLessons.push(id);
    else this.state.bookmarkedLessons.splice(idx, 1);
    this.save();
  },
  toggleReelBookmark(id) {
    const idx = this.state.bookmarkedReels.indexOf(id);
    if (idx === -1) this.state.bookmarkedReels.push(id);
    else this.state.bookmarkedReels.splice(idx, 1);
    this.save();
  },
  markReelSeen(id) {
    if (!this.state.seenReels.includes(id)) {
      this.state.seenReels.push(id);
      this.save();
    }
  },
  exportJson() {
    return JSON.stringify(this.state, null, 2);
  },
  importJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== "object" || typeof parsed.totalXp !== "number") {
      throw new Error("Format backup tidak valid");
    }
    this.state = { ...structuredClone(DEFAULT_STATE), ...parsed };
    document.documentElement.setAttribute("data-theme", this.state.theme);
    this.save();
  },
  resetAll() {
    const keepTheme = this.state.theme;
    this.state = { ...structuredClone(DEFAULT_STATE), theme: keepTheme };
    this.save();
  }
};
