"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface UserProfile {
  name: string;
  constituency: string;
  isRegistered: boolean;
  voterCardId: string;
  registrationDate: string;
}

export interface QuizRecord {
  id: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  score: number;
  totalQuestions: number;
  date: string;
}

export interface Badge {
  id: string;
  title: { en: string; es: string; hi: string };
  desc: { en: string; es: string; hi: string };
  icon: string;
  unlockedAt: string;
}

interface AppContextType {
  userProfile: UserProfile | null;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  completedLessons: string[]; // Lesson IDs completed
  completeLesson: (lessonId: string) => void;
  bookmarkedLessons: string[]; // Lesson IDs bookmarked
  toggleBookmark: (lessonId: string) => void;
  quizRecords: QuizRecord[];
  addQuizRecord: (record: Omit<QuizRecord, "date">) => void;
  badges: Badge[];
  unlockBadge: (badgeId: string) => void;
  resetAllProgress: () => void;
  hasBadge: (badgeId: string) => boolean;
}

const ALL_BADGES: Omit<Badge, "unlockedAt">[] = [
  {
    id: "voter_ready",
    title: { en: "Eligible Voter", es: "Votante Elegible", hi: "योग्य मतदाता" },
    desc: { en: "Checked eligibility and verified requirements.", es: "Verificó su elegibilidad y requisitos.", hi: "अपनी पात्रता जांची और आवश्यकताओं को सत्यापित किया।" },
    icon: "ShieldAlert"
  },
  {
    id: "registered",
    title: { en: "Registered Citizen", es: "Ciudadano Registrado", hi: "पंजीकृत नागरिक" },
    desc: { en: "Simulated registration and generated a Voter ID card.", es: "Simuló el registro y generó su credencial electoral.", hi: "पंजीकरण का अनुकरण किया और मतदाता पहचान पत्र बनाया।" },
    icon: "FileSignature"
  },
  {
    id: "first_vote",
    title: { en: "First Vote Cast", es: "Primer Voto Emitido", hi: "पहला वोट डाला" },
    desc: { en: "Successfully simulated casting a vote using the EVM & VVPAT.", es: "Simuló con éxito la emisión del voto en el EVM y VVPAT.", hi: "EVM और VVPAT का उपयोग करके सफलतापूर्वक वोट डालने का अनुकरण किया।" },
    icon: "Vote"
  },
  {
    id: "quiz_novice",
    title: { en: "Civic Learner", es: "Estudiante Cívico", hi: "नागरिक शिक्षार्थी" },
    desc: { en: "Completed a quiz and scored points.", es: "Completó un cuestionario y sumó puntos.", hi: "एक प्रश्नोत्तरी पूरी की और अंक प्राप्त किए।" },
    icon: "BookOpen"
  },
  {
    id: "quiz_master",
    title: { en: "Democracy Champion", es: "Campeón de la Democracia", hi: "लोकतंत्र चैंपियन" },
    desc: { en: "Scored 100% on any quiz level.", es: "Obtuvo el 100% en cualquier nivel del cuestionario.", hi: "किसी भी प्रश्नोत्तरी स्तर पर 100% अंक प्राप्त किए।" },
    icon: "Trophy"
  },
  {
    id: "civic_scholar",
    title: { en: "Election Scholar", es: "Erudito Electoral", hi: "चुनाव विद्वान" },
    desc: { en: "Completed all 6 election process modules.", es: "Completó los 6 módulos del proceso electoral.", hi: "सभी 6 चुनाव प्रक्रिया मॉड्यूल पूरे किए।" },
    icon: "Award"
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null);
  const [completedLessons, setCompletedLessonsState] = useState<string[]>([]);
  const [bookmarkedLessons, setBookmarkedLessonsState] = useState<string[]>([]);
  const [quizRecords, setQuizRecordsState] = useState<QuizRecord[]>([]);
  const [badges, setBadgesState] = useState<Badge[]>([]);

  // Load from LocalStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedProfile = localStorage.getItem("user-profile");
        const savedLessons = localStorage.getItem("completed-lessons");
        const savedBookmarks = localStorage.getItem("bookmarked-lessons");
        const savedQuizzes = localStorage.getItem("quiz-records");
        const savedBadges = localStorage.getItem("unlocked-badges");

        if (savedProfile) setUserProfileState(JSON.parse(savedProfile));
        if (savedLessons) setCompletedLessonsState(JSON.parse(savedLessons));
        if (savedBookmarks) setBookmarkedLessonsState(JSON.parse(savedBookmarks));
        if (savedQuizzes) setQuizRecordsState(JSON.parse(savedQuizzes));
        if (savedBadges) setBadgesState(JSON.parse(savedBadges));
      } catch (e) {
        console.error("Failed to load local storage state", e);
      }
    }
  }, []);

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    setUserProfileState((prev) => {
      const updated = prev ? { ...prev, ...profile } : {
        name: "",
        constituency: "",
        isRegistered: false,
        voterCardId: "",
        registrationDate: "",
        ...profile
      };
      localStorage.setItem("user-profile", JSON.stringify(updated));
      return updated;
    });
  };

  const completeLesson = (lessonId: string) => {
    setCompletedLessonsState((prev) => {
      if (prev.includes(lessonId)) return prev;
      const updated = [...prev, lessonId];
      localStorage.setItem("completed-lessons", JSON.stringify(updated));
      return updated;
    });
  };

  const toggleBookmark = (lessonId: string) => {
    setBookmarkedLessonsState((prev) => {
      const updated = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      localStorage.setItem("bookmarked-lessons", JSON.stringify(updated));
      return updated;
    });
  };

  const addQuizRecord = (record: Omit<QuizRecord, "date">) => {
    const fullRecord: QuizRecord = {
      ...record,
      date: new Date().toISOString().split("T")[0]
    };
    setQuizRecordsState((prev) => {
      const updated = [...prev, fullRecord];
      localStorage.setItem("quiz-records", JSON.stringify(updated));
      return updated;
    });

    // Check for badges
    unlockBadge("quiz_novice");
    if (record.score === record.totalQuestions) {
      unlockBadge("quiz_master");
    }
  };

  const unlockBadge = (badgeId: string) => {
    setBadgesState((prev) => {
      if (prev.some((b) => b.id === badgeId)) return prev;
      const staticBadge = ALL_BADGES.find((b) => b.id === badgeId);
      if (!staticBadge) return prev;

      const newBadge: Badge = {
        ...staticBadge,
        unlockedAt: new Date().toISOString().split("T")[0]
      };
      const updated = [...prev, newBadge];
      localStorage.setItem("unlocked-badges", JSON.stringify(updated));
      return updated;
    });
  };

  const hasBadge = (badgeId: string): boolean => {
    return badges.some((b) => b.id === badgeId);
  };

  const resetAllProgress = () => {
    setUserProfileState(null);
    setCompletedLessonsState([]);
    setBookmarkedLessonsState([]);
    setQuizRecordsState([]);
    setBadgesState([]);
    localStorage.removeItem("user-profile");
    localStorage.removeItem("completed-lessons");
    localStorage.removeItem("bookmarked-lessons");
    localStorage.removeItem("quiz-records");
    localStorage.removeItem("unlocked-badges");
  };

  return (
    <AppContext.Provider
      value={{
        userProfile,
        updateUserProfile,
        completedLessons,
        completeLesson,
        bookmarkedLessons,
        toggleBookmark,
        quizRecords,
        addQuizRecord,
        badges,
        unlockBadge,
        resetAllProgress,
        hasBadge,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
