import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MOCK_USER, MOCK_COURSES, MOCK_ACTIVITIES } from "@/lib/constants"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white" role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight text-balance">
                  Master Your Driving Skills with Confidence
                </h1>
                <p className="text-lg sm:text-xl lg:text-2xl text-blue-100 text-pretty max-w-2xl mx-auto lg:mx-0">
                  Comprehensive online driving education designed to help you pass your test and become a safe,
                  confident driver.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-white text-blue-700 hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700 font-semibold px-6 sm:px-8 py-3"
                  asChild
                >
                  <Link href="/courses">Start Learning Today</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-700 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700 px-6 sm:px-8 py-3 bg-transparent"
                  asChild
                >
                  <Link href="/quizzes">Take Practice Test</Link>
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-4">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold">10,000+</div>
                  <div className="text-sm text-blue-200">Students Passed</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold">95%</div>
                  <div className="text-sm text-blue-200">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold">50+</div>
                  <div className="text-sm text-blue-200">Lessons Available</div>
                </div>
              </div>
            </div>

            <div className="relative order-first lg:order-last">
              <div className="aspect-square bg-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
                <img
                  src="/modern-car-dashboard-with-steering-wheel.png"
                  alt="Modern car dashboard showing driving education interface"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white text-blue-700 p-4 rounded-xl shadow-lg">
                <div className="text-sm font-medium">Your Progress</div>
                <div className="text-2xl font-bold" aria-label={`${MOCK_USER.overallProgress} percent complete`}>
                  {MOCK_USER.overallProgress}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-12 sm:py-16 lg:py-24" aria-labelledby="featured-courses-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 id="featured-courses-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Featured Courses
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Start with our most popular courses designed to build your driving knowledge step by step.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {MOCK_COURSES.slice(0, 3).map((course) => (
              <Card
                key={course.id}
                className="bg-white border-gray-200 hover:shadow-lg transition-shadow duration-300 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2"
              >
                <CardHeader className="pb-4">
                  <div className="aspect-video bg-gray-100 rounded-lg mb-4 overflow-hidden">
                    <img
                      src={course.imageUrl || "/placeholder.svg"}
                      alt={`${course.title} course illustration`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-2">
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
                  <CardTitle className="text-gray-900 text-lg">{course.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{course.description}</p>

                  {course.status !== "not-started" && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-500">Progress</span>
                        <span
                          className="text-xs font-medium text-gray-700"
                          aria-label={`${course.progress} percent complete`}
                        >
                          {course.progress}%
                        </span>
                      </div>
                      <Progress
                        value={course.progress}
                        className="h-1.5"
                        aria-label={`Course progress: ${course.progress}%`}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500">
                      {course.status === "completed"
                        ? `${course.totalLessons} lessons`
                        : `${course.completedLessons}/${course.totalLessons} lessons`}
                    </span>
                    <Button
                      variant={course.status === "completed" ? "outline" : "default"}
                      className={
                        course.status !== "completed"
                          ? "bg-blue-500 hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                          : "focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                      }
                      size="sm"
                      asChild
                    >
                      <Link href={`/courses/${course.id}`}>
                        {course.status === "completed"
                          ? "Review"
                          : course.status === "in-progress"
                            ? "Continue"
                            : "Start Course"}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <Button
              size="lg"
              variant="outline"
              className="px-6 sm:px-8 bg-transparent focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              asChild
            >
              <Link href="/courses">View All Courses</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Stats & Recent Activity */}
      <section className="bg-white py-12 sm:py-16" aria-labelledby="learning-journey-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Quick Stats */}
            <div>
              <h3 id="learning-journey-heading" className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
                Your Learning Journey
              </h3>
              <div className="space-y-6">
                <Card className="bg-gray-50 border-gray-200">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="text-blue-600 font-bold text-base sm:text-lg">
                          {MOCK_USER.completedCourses}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Courses Completed</div>
                        <div className="text-sm text-gray-600">Out of {MOCK_USER.totalCourses} total courses</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-50 border-gray-200">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="text-green-600 font-bold text-base sm:text-lg">
                          {MOCK_USER.overallProgress}%
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Overall Progress</div>
                        <div className="text-sm text-gray-600">Keep up the great work!</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Recent Activity</h3>
              <Card className="bg-gray-50 border-gray-200">
                <CardContent className="p-4 sm:p-6">
                  <div className="space-y-4" role="list" aria-label="Recent learning activities">
                    {MOCK_ACTIVITIES.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-center gap-4 p-3 bg-white rounded-lg"
                        role="listitem"
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            activity.status === "completed" ? "bg-green-600" : "bg-blue-500"
                          }`}
                          aria-hidden="true"
                        ></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                          <p className="text-xs text-gray-600">
                            {activity.description} • {activity.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-gray-900 text-white py-12 sm:py-16" role="region" aria-labelledby="cta-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 id="cta-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            Ready to Get Your License?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-6 sm:mb-8">
            Join thousands of successful students who have passed their driving test with our comprehensive program.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 px-6 sm:px-8"
              asChild
            >
              <Link href="/courses">Start Your Journey</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-600 text-white hover:bg-gray-800 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-900 px-6 sm:px-8 bg-transparent"
              asChild
            >
              <Link href="/quizzes">Practice Tests</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
