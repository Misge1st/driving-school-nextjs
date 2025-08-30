import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MOCK_USER, MOCK_COURSES, MOCK_QUIZZES, MOCK_ACTIVITIES } from "@/lib/constants"
import Link from "next/link"

export default function ProfilePage() {
  const completedCourses = MOCK_COURSES.filter((course) => course.status === "completed")
  const completedQuizzes = MOCK_QUIZZES.filter((quiz) => quiz.completed)
  const averageQuizScore =
    completedQuizzes.length > 0
      ? Math.round(completedQuizzes.reduce((acc, quiz) => acc + (quiz.score || 0), 0) / completedQuizzes.length)
      : 0

  const achievements = [
    {
      id: "1",
      title: "First Course Complete",
      description: "Completed your first driving course",
      icon: "🎓",
      earned: true,
      earnedDate: "2024-01-20",
    },
    {
      id: "2",
      title: "Quiz Master",
      description: "Scored 90% or higher on 3 quizzes",
      icon: "🏆",
      earned: true,
      earnedDate: "2024-01-25",
    },
    {
      id: "3",
      title: "Perfect Score",
      description: "Achieved 100% on any quiz",
      icon: "⭐",
      earned: false,
      earnedDate: null,
    },
    {
      id: "4",
      title: "Course Champion",
      description: "Complete all available courses",
      icon: "👑",
      earned: false,
      earnedDate: null,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">My Profile</h1>
          <p className="text-lg text-gray-600">Track your progress and manage your learning journey</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-white border-gray-200">
              <CardHeader className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                  <img
                    src={MOCK_USER.avatar || "/placeholder.svg?height=96&width=96"}
                    alt={MOCK_USER.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                </div>
                <CardTitle className="text-xl text-gray-900">{MOCK_USER.name}</CardTitle>
                <p className="text-gray-600">{MOCK_USER.email}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Member Since</span>
                    <span className="font-medium text-gray-900">
                      {new Date(MOCK_USER.joinDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Overall Progress</span>
                    <span className="font-medium text-gray-900">{MOCK_USER.overallProgress}%</span>
                  </div>
                  <Progress value={MOCK_USER.overallProgress} className="h-2" />
                  <Button className="w-full bg-blue-500 hover:bg-blue-600" asChild>
                    <Link href="/settings">Edit Profile</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Courses Completed</span>
                  <span className="font-bold text-green-600">{completedCourses.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quizzes Taken</span>
                  <span className="font-bold text-blue-600">{completedQuizzes.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Quiz Score</span>
                  <span className="font-bold text-purple-600">{averageQuizScore}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Achievements</span>
                  <span className="font-bold text-orange-600">
                    {achievements.filter((a) => a.earned).length}/{achievements.length}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Learning Progress */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">Learning Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Course Progress */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">Course Progress</h3>
                    <div className="space-y-3">
                      {MOCK_COURSES.map((course) => (
                        <div key={course.id} className="flex items-center gap-3">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-gray-900">{course.title}</span>
                              <span className="text-xs text-gray-600">{course.progress}%</span>
                            </div>
                            <Progress value={course.progress} className="h-1.5" />
                          </div>
                          <Badge
                            className={
                              course.status === "completed"
                                ? "bg-green-600 text-white"
                                : course.status === "in-progress"
                                  ? "bg-blue-500 text-white"
                                  : "bg-gray-500 text-white"
                            }
                          >
                            {course.status === "completed"
                              ? "Done"
                              : course.status === "in-progress"
                                ? "Active"
                                : "New"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quiz Results */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">Recent Quiz Results</h3>
                    <div className="space-y-3">
                      {MOCK_QUIZZES.filter((quiz) => quiz.completed)
                        .slice(0, 4)
                        .map((quiz) => (
                          <div key={quiz.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <div className="font-medium text-gray-900 text-sm">{quiz.title}</div>
                              <div className="text-xs text-gray-600">{quiz.questionCount} questions</div>
                            </div>
                            <div className="text-right">
                              <div
                                className={`font-bold text-sm ${
                                  (quiz.score || 0) >= 80 ? "text-green-600" : "text-orange-600"
                                }`}
                              >
                                {quiz.score}%
                              </div>
                              <div className="text-xs text-gray-600">
                                {(quiz.score || 0) >= 80 ? "Passed" : "Review"}
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">Achievements</CardTitle>
                <p className="text-gray-600">Unlock badges as you progress through your learning journey</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`p-4 rounded-lg border ${
                        achievement.earned ? "bg-yellow-50 border-yellow-200" : "bg-gray-50 border-gray-200 opacity-60"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                          {achievement.earned && achievement.earnedDate && (
                            <p className="text-xs text-green-600 mt-1">
                              Earned on {new Date(achievement.earnedDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                        {achievement.earned && <Badge className="bg-green-600 text-white">Earned</Badge>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {MOCK_ACTIVITIES.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          activity.status === "completed" ? "bg-green-600" : "bg-blue-500"
                        }`}
                      ></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                        <p className="text-xs text-gray-600">
                          {activity.description} • {activity.timestamp}
                        </p>
                      </div>
                      <Badge
                        className={
                          activity.status === "completed" ? "bg-green-600 text-white" : "bg-blue-500 text-white"
                        }
                      >
                        {activity.status === "completed" ? "Done" : "Active"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
