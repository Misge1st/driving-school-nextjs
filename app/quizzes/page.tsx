import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { MOCK_QUIZZES } from "@/lib/constants"
import Link from "next/link"

export default function QuizzesPage() {
  const categories = Array.from(new Set(MOCK_QUIZZES.map((quiz) => quiz.category)))
  const completedQuizzes = MOCK_QUIZZES.filter((quiz) => quiz.completed)
  const averageScore =
    completedQuizzes.length > 0
      ? Math.round(completedQuizzes.reduce((acc, quiz) => acc + (quiz.score || 0), 0) / completedQuizzes.length)
      : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Practice Quizzes</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Test your knowledge and prepare for your driving license exam with our comprehensive practice quizzes. Track
            your progress and identify areas for improvement.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex-1 max-w-md">
              <Input placeholder="Search quizzes..." className="w-full" />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button variant="outline" size="sm" className="bg-blue-500 text-white border-blue-500">
                All
              </Button>
              {categories.map((category) => (
                <Button key={category} variant="outline" size="sm">
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8 bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-gray-900">Your Quiz Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">{completedQuizzes.length}</div>
                <div className="text-sm text-gray-600">Completed Quizzes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{averageScore}%</div>
                <div className="text-sm text-gray-600">Average Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">
                  {MOCK_QUIZZES.length - completedQuizzes.length}
                </div>
                <div className="text-sm text-gray-600">Remaining</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">
                  {completedQuizzes.filter((q) => (q.score || 0) >= 80).length}
                </div>
                <div className="text-sm text-gray-600">Passed (80%+)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quizzes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_QUIZZES.map((quiz) => (
            <Card
              key={quiz.id}
              className="bg-white border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="text-xs">
                    {quiz.category}
                  </Badge>
                  <Badge
                    className={
                      quiz.completed
                        ? (quiz.score || 0) >= 80
                          ? "bg-green-600 text-white"
                          : "bg-orange-600 text-white"
                        : "bg-gray-500 text-white"
                    }
                  >
                    {quiz.completed ? ((quiz.score || 0) >= 80 ? "Passed" : "Needs Review") : "Not Taken"}
                  </Badge>
                </div>
                <CardTitle className="text-gray-900 text-lg leading-tight">{quiz.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{quiz.description}</p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Questions</span>
                    <span className="font-medium text-gray-700">{quiz.questionCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Time Limit</span>
                    <span className="font-medium text-gray-700">{quiz.timeLimit} min</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Difficulty</span>
                    <Badge
                      variant="outline"
                      className={
                        quiz.difficulty === "easy"
                          ? "border-green-300 text-green-700"
                          : quiz.difficulty === "medium"
                            ? "border-orange-300 text-orange-700"
                            : "border-red-300 text-red-700"
                      }
                    >
                      {quiz.difficulty.charAt(0).toUpperCase() + quiz.difficulty.slice(1)}
                    </Badge>
                  </div>
                  {quiz.completed && quiz.score !== undefined && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Your Score</span>
                      <span className={`font-bold ${(quiz.score || 0) >= 80 ? "text-green-600" : "text-orange-600"}`}>
                        {quiz.score}%
                      </span>
                    </div>
                  )}
                </div>

                {quiz.completed && quiz.score !== undefined && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">Score</span>
                      <span className="text-xs font-medium text-gray-700">{quiz.score}%</span>
                    </div>
                    <Progress value={quiz.score} className="h-2" />
                  </div>
                )}

                <Button
                  className={quiz.completed ? "w-full" : "w-full bg-blue-500 hover:bg-blue-600"}
                  variant={quiz.completed ? "outline" : "default"}
                  asChild
                >
                  <Link href={`/quizzes/${quiz.id}`}>{quiz.completed ? "Retake Quiz" : "Start Quiz"}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Study Tips */}
        <div className="mt-12">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quiz Tips for Success</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Before Taking a Quiz:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Review the related course material first</li>
                    <li>• Find a quiet environment without distractions</li>
                    <li>• Ensure you have enough time to complete it</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">During the Quiz:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Read each question carefully</li>
                    <li>• Don't rush - you have plenty of time</li>
                    <li>• Review your answers before submitting</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button size="lg" className="bg-blue-500 hover:bg-blue-600" asChild>
                  <Link href="/courses">Review Course Material</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
