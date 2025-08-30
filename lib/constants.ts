import type { Course, Quiz, User, Activity } from "./types"

export const MOCK_USER: User = {
  id: "1",
  name: "John Doe",
  email: "john.doe@example.com",
  avatar: "/diverse-user-avatars.png",
  overallProgress: 68,
  completedCourses: 2,
  totalCourses: 5,
  joinDate: "2024-01-15",
}

export const MOCK_COURSES: Course[] = [
  {
    id: "1",
    title: "Traffic Rules",
    description: "Learn essential traffic rules and regulations",
    progress: 100,
    totalLessons: 12,
    completedLessons: 12,
    status: "completed",
    imageUrl: "/traffic-rules-illustration.png",
    category: "Theory",
  },
  {
    id: "2",
    title: "Road Signs",
    description: "Master different types of road signs and their meanings",
    progress: 53,
    totalLessons: 15,
    completedLessons: 8,
    status: "in-progress",
    imageUrl: "/road-signs-illustration.png",
    category: "Theory",
  },
  {
    id: "3",
    title: "Parking Techniques",
    description: "Learn proper parking methods and techniques",
    progress: 0,
    totalLessons: 10,
    completedLessons: 0,
    status: "not-started",
    imageUrl: "/parking-techniques.png",
    category: "Practical",
  },
  {
    id: "4",
    title: "Defensive Driving",
    description: "Develop safe and defensive driving skills",
    progress: 25,
    totalLessons: 8,
    completedLessons: 2,
    status: "in-progress",
    imageUrl: "/defensive-driving.png",
    category: "Safety",
  },
]

export const MOCK_QUIZZES: Quiz[] = [
  {
    id: "1",
    title: "Traffic Rules Quiz",
    description: "Test your knowledge of basic traffic rules",
    questionCount: 20,
    timeLimit: 30,
    difficulty: "easy",
    completed: true,
    score: 85,
    category: "Theory",
  },
  {
    id: "2",
    title: "Road Signs Assessment",
    description: "Identify and understand various road signs",
    questionCount: 25,
    timeLimit: 35,
    difficulty: "medium",
    completed: true,
    score: 92,
    category: "Theory",
  },
  {
    id: "3",
    title: "Parking Rules Test",
    description: "Master parking regulations and techniques",
    questionCount: 15,
    timeLimit: 20,
    difficulty: "medium",
    completed: false,
    category: "Practical",
  },
]

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: "1",
    type: "quiz",
    title: "Completed Practice Test #3",
    description: "Score: 85%",
    timestamp: "2 hours ago",
    status: "completed",
  },
  {
    id: "2",
    type: "course",
    title: "Started Road Signs Module",
    description: "Progress: 53%",
    timestamp: "Yesterday",
    status: "in-progress",
  },
  {
    id: "3",
    type: "course",
    title: "Finished Traffic Rules Module",
    description: "All lessons completed",
    timestamp: "3 days ago",
    status: "completed",
  },
]

export const NAVIGATION_ITEMS = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Courses", href: "/courses", icon: "book" },
  { label: "Quizzes", href: "/quizzes", icon: "quiz" },
  { label: "Profile", href: "/profile", icon: "user" },
  { label: "Settings", href: "/settings", icon: "settings" },
]
