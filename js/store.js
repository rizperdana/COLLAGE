const STORAGE_KEY = "collage_global_prep_v2";

const DEFAULT_STATE = {
  theme: "dark",
  targetExam: "sat",
  targetDate: "",
  dailyHours: 2,
  completedLessons: [],
  bookmarkedExams: ["sat", "utbk"],
  flashcardMastery: {}, // { [id]: 'again' | 'good' | 'mastered' }
  quizHistory: [],      // [{ date, exam, mode, score, total, accuracy }]
  answeredCorrectly: [],// question IDs mastered
  streakDays: 1,
  lastActiveDate: new Date().toISOString().slice(0, 10)
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const merged = { ...structuredClone(DEFAULT_STATE), ...parsed };

    // Update daily streak gracefully
    const today = new Date().toISOString().slice(0, 10);
    if (merged.lastActiveDate !== today) {
      const prev = new Date(merged.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      merged.streakDays = diffDays === 1 ? (merged.streakDays || 1) + 1 : 1;
      merged.lastActiveDate = today;
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export const store = {
  state: loadState(),
  listeners: new Set(),

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore quota errors in private browsing
    }
    this.listeners.forEach((fn) => fn(this.state));
  },

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  },

  setTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    this.save();
  },

  toggleTheme() {
    this.setTheme(this.state.theme === "dark" ? "light" : "dark");
  },

  setTargetExam(examId) {
    this.state.targetExam = examId;
    this.save();
  },

  toggleLessonComplete(lessonId) {
    const idx = this.state.completedLessons.indexOf(lessonId);
    if (idx === -1) this.state.completedLessons.push(lessonId);
    else this.state.completedLessons.splice(idx, 1);
    this.save();
  },

  toggleBookmarkExam(examId) {
    const idx = this.state.bookmarkedExams.indexOf(examId);
    if (idx === -1) this.state.bookmarkedExams.push(examId);
    else this.state.bookmarkedExams.splice(idx, 1);
    this.save();
  },

  rateFlashcard(cardId, rating) {
    this.state.flashcardMastery[cardId] = rating;
    this.save();
  },

  recordQuizResult(result) {
    this.state.quizHistory.unshift({
      date: new Date().toISOString(),
      ...result
    });
    if (this.state.quizHistory.length > 20) {
      this.state.quizHistory.pop();
    }
    if (Array.isArray(result.correctIds)) {
      const set = new Set(this.state.answeredCorrectly);
      result.correctIds.forEach((id) => set.add(id));
      this.state.answeredCorrectly = [...set];
    }
    this.save();
  },

  setPlannerPrefs({ targetExam, targetDate, dailyHours }) {
    if (targetExam) this.state.targetExam = targetExam;
    if (targetDate !== undefined) this.state.targetDate = targetDate;
    if (dailyHours) this.state.dailyHours = Number(dailyHours);
    this.save();
  },

  resetProgress() {
    const keepTheme = this.state.theme;
    this.state = { ...structuredClone(DEFAULT_STATE), theme: keepTheme };
    this.save();
  }
};
