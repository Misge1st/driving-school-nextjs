import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MOCK_COURSES } from "@/lib/constants"
import Link from "next/link"
import { notFound } from "next/navigation"

interface CourseDetailPageProps {
  params: {
    id: string
  }
}

// Mock lesson data for course details
const MOCK_LESSONS = [
  { id: "1", title: "Introduction to Traffic Rules", duration: "15 min", completed: true },
  { id: "2", title: "Right of Way Principles", duration: "20 min", completed: true },
  { id: "3", title: "Speed Limits and Regulations", duration: "18 min", completed: true },
  { id: "4", title: "Traffic Light Systems", duration: "12 min", completed: false },
  { id: "5", title: "Pedestrian Crossings", duration: "16 min", completed: false },
  { id: "6", title: "School Zone Safety", duration: "14 min", completed: false },
]

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const course = MOCK_COURSES.find((c) => c.id === params.id)

  if (!course) {
    notFound()
  }

  const completedLessons = MOCK_LESSONS.filter((lesson) => lesson.completed).length
  const totalDuration = MOCK_LESSONS.reduce((acc, lesson) => {
    const minutes = Number.parseInt(lesson.duration.split(" ")[0])
    return acc + minutes
  }, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/courses" className="hover:text-blue-600">
              Courses
            </Link>
            <span>/</span>
            <span className="text-gray-900">{course.title}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Header */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="secondary">{course.category}</Badge>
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
                <CardTitle className="text-2xl lg:text-3xl text-gray-900 mb-4">{course.title}</CardTitle>
                <p className="text-lg text-gray-600">{course.description}</p>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-6">
                  <img
                    src={course.imageUrl || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {course.status !== "not-started" && (
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Course Progress</span>
                      <span className="text-sm font-medium text-gray-900">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-3" />
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className={course.status !== "completed" ? "bg-blue-500 hover:bg-blue-600" : ""}
                    variant={course.status === "completed" ? "outline" : "default"}
                  >
                    {course.status === "completed"
                      ? "Review Course"
                      : course.status === "in-progress"
                        ? "Continue Learning"
                        : "Start Course"}
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/quizzes">Take Quiz</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Course Content */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">Course Content</CardTitle>
                <p className="text-gray-600">
                  {MOCK_LESSONS.length} lessons • {totalDuration} minutes total
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {MOCK_LESSONS.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                        lesson.completed
                          ? "bg-green-50 border-green-200"
                          : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          lesson.completed ? "bg-green-600 text-white" : "bg-gray-300 text-gray-700"
                        }`}
                      >
                        {lesson.completed ? "✓" : index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{lesson.title}</h4>
                        <p className="text-sm text-gray-600">{lesson.duration}</p>
                      </div>
                      <Button
                        size="sm"
                        variant={lesson.completed ? "outline" : "default"}
                        className={!lesson.completed ? "bg-blue-500 hover:bg-blue-600" : ""}
                      >
                        {lesson.completed ? "Review" : "Start"}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Stats */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Course Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Lessons</span>
                  <span className="font-medium text-gray-900">{course.totalLessons}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Completed</span>
                  <span className="font-medium text-gray-900">{course.completedLessons}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-medium text-gray-900">{totalDuration} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category</span>
                  <span className="font-medium text-gray-900">{course.category}</span>
                </div>
              </CardContent>
            </Card>

            {/* Related Courses */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Related Courses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {MOCK_COURSES.filter((c) => c.id !== course.id && c.category === course.category)
                  .slice(0, 2)
                  .map((relatedCourse) => (
                    <Link
                      key={relatedCourse.id}
                      href={`/courses/${relatedCourse.id}`}
                      className="block p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <h4 className="font-medium text-gray-900 text-sm mb-1">{relatedCourse.title}</h4>
                      <p className="text-xs text-gray-600 mb-2">{relatedCourse.totalLessons} lessons</p>
                      <Badge
                        size="sm"
                        className={
                          relatedCourse.status === "completed"
                            ? "bg-green-600 text-white"
                            : relatedCourse.status === "in-progress"
                              ? "bg-blue-500 text-white"
                              : "bg-gray-500 text-white"
                        }
                      >
                        {relatedCourse.status === "completed"
                          ? "Completed"
                          : relatedCourse.status === "in-progress"
                            ? "In Progress"
                            : "Not Started"}
                      </Badge>
                    </Link>
                  ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
                <p className="text-sm text-gray-600 mb-4">Get support or ask questions about this course.</p>
                <Button size="sm" variant="outline" className="w-full bg-transparent">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
