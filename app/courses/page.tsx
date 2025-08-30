import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { MOCK_COURSES } from "@/lib/constants"
import Link from "next/link"

export default function CoursesPage() {
  const categories = Array.from(new Set(MOCK_COURSES.map((course) => course.category)))

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">All Courses</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Master driving theory and practical skills with our comprehensive course library. Each course is designed to
            build your confidence and knowledge step by step.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex-1 max-w-md">
              <Input placeholder="Search courses..." className="w-full" />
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
            <CardTitle className="text-gray-900">Your Progress Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {MOCK_COURSES.filter((c) => c.status === "completed").length}
                </div>
                <div className="text-sm text-gray-600">Completed Courses</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">
                  {MOCK_COURSES.filter((c) => c.status === "in-progress").length}
                </div>
                <div className="text-sm text-gray-600">In Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-600 mb-1">
                  {MOCK_COURSES.filter((c) => c.status === "not-started").length}
                </div>
                <div className="text-sm text-gray-600">Not Started</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_COURSES.map((course) => (
            <Card
              key={course.id}
              className="bg-white border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader className="pb-4">
                <div className="aspect-video bg-gray-100 rounded-lg mb-4 overflow-hidden">
                  <img
                    src={course.imageUrl || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {course.category}
                  </Badge>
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
                      ? "Completed"
                      : course.status === "in-progress"
                        ? "In Progress"
                        : "Not Started"}
                  </Badge>
                </div>
                <CardTitle className="text-gray-900 text-lg leading-tight">{course.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{course.description}</p>

                {course.status !== "not-started" && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">Progress</span>
                      <span className="text-xs font-medium text-gray-700">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                )}

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">
                    {course.status === "completed"
                      ? `${course.totalLessons} lessons`
                      : `${course.completedLessons}/${course.totalLessons} lessons`}
                  </span>
                  <span className="text-sm font-medium text-gray-700">
                    {course.status === "completed"
                      ? "100%"
                      : `${Math.round((course.completedLessons / course.totalLessons) * 100)}%`}
                  </span>
                </div>

                <Button
                  className={course.status === "completed" ? "w-full" : "w-full bg-blue-500 hover:bg-blue-600"}
                  variant={course.status === "completed" ? "outline" : "default"}
                  asChild
                >
                  <Link href={`/courses/${course.id}`}>
                    {course.status === "completed"
                      ? "Review Course"
                      : course.status === "in-progress"
                        ? "Continue Learning"
                        : "Start Course"}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Test Your Knowledge?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Once you've completed a few courses, challenge yourself with our practice quizzes to reinforce your
                learning and prepare for the real test.
              </p>
              <Button size="lg" className="bg-blue-500 hover:bg-blue-600" asChild>
                <Link href="/quizzes">Take Practice Quiz</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
