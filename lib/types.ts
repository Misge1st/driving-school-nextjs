export interface Course {
  id: string
  title: string
  description: string
  progress: number
  totalLessons: number
  completedLessons: number
  status: "not-started" | "in-progress" | "completed"
  imageUrl: string
  category: string
}

export interface Quiz {
  id: string
  title: string
  description: string
  questionCount: number
  timeLimit: number
  difficulty: "easy" | "medium" | "hard"
  completed: boolean
  score?: number
  category: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  overallProgress: number
  completedCourses: number
  totalCourses: number
  joinDate: string
}

export interface Activity {
  id: string
  type: "course" | "quiz" | "achievement"
  title: string
  description: string
  timestamp: string
  status: "completed" | "in-progress" | "started"
}
