"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MOCK_QUIZZES } from "@/lib/constants"
import Link from "next/link"
import { notFound } from "next/navigation"

interface QuizDetailPageProps {
  params: {
    id: string
  }
}

// Mock quiz questions
const MOCK_QUESTIONS = [
  {
    id: "1",
    question: "What should you do when approaching a yellow traffic light?",
    options: [
      "Speed up to get through quickly",
      "Prepare to stop if it's safe to do so",
      "Always stop immediately",
      "Ignore it and continue",
    ],
    correctAnswer: 1,
    explanation: "A yellow light means prepare to stop. You should only proceed if stopping would be unsafe.",
  },
  {
    id: "2",
    question: "What is the maximum speed limit in a school zone during school hours?",
    options: ["25 mph", "15 mph", "35 mph", "20 mph"],
    correctAnswer: 0,
    explanation: "School zones typically have a 25 mph speed limit during school hours for child safety.",
  },
  {
    id: "3",
    question: "When must you yield the right of way?",
    options: [
      "When entering a highway from an on-ramp",
      "When making a left turn at an intersection",
      "When pedestrians are in a crosswalk",
      "All of the above",
    ],
    correctAnswer: 3,
    explanation: "You must yield in all these situations to ensure safe traffic flow and pedestrian safety.",
  },
]

export default function QuizDetailPage({ params }: QuizDetailPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [quizStarted, setQuizStarted] = useState(false)

  const quiz = MOCK_QUIZZES.find((q) => q.id === params.id)

  if (!quiz) {
    notFound()
  }

  useEffect(() => {
    if (quizStarted && timeRemaining > 0 && !showResults) {
      const timer = setTimeout(() => setTimeRemaining(timeRemaining - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeRemaining === 0 && quizStarted && !showResults) {
      handleSubmitQuiz()
    }
  }, [timeRemaining, quizStarted, showResults])

  const startQuiz = () => {
    setQuizStarted(true)
    setTimeRemaining(quiz.timeLimit * 60) // Convert minutes to seconds
    setCurrentQuestion(0)
    setSelectedAnswers([])
    setShowResults(false)
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNextQuestion = () => {
    if (currentQuestion < MOCK_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmitQuiz = () => {
    setShowResults(true)
  }

  const calculateScore = () => {
    const correctAnswers = selectedAnswers.filter(
      (answer, index) => answer === MOCK_QUESTIONS[index]?.correctAnswer,
    ).length
    return Math.round((correctAnswers / MOCK_QUESTIONS.length) * 100)
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {/* Breadcrumb */}
          <nav className="mb-6" aria-label="Breadcrumb">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Link
                href="/quizzes"
                className="hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
              >
                Quizzes
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-gray-900" aria-current="page">
                {quiz.title}
              </span>
            </div>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <Badge variant="secondary">{quiz.category}</Badge>
                    <Badge
                      className={
                        quiz.difficulty === "easy"
                          ? "bg-green-600 text-white"
                          : quiz.difficulty === "medium"
                            ? "bg-orange-600 text-white"
                            : "bg-red-600 text-white"
                      }
                    >
                      {quiz.difficulty.charAt(0).toUpperCase() + quiz.difficulty.slice(1)}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl sm:text-2xl lg:text-3xl text-gray-900 mb-4">{quiz.title}</CardTitle>
                  <p className="text-base sm:text-lg text-gray-600">{quiz.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div
                          className="text-xl sm:text-2xl font-bold text-blue-600"
                          aria-label={`${quiz.questionCount} questions`}
                        >
                          {quiz.questionCount}
                        </div>
                        <div className="text-sm text-gray-600">Questions</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div
                          className="text-xl sm:text-2xl font-bold text-green-600"
                          aria-label={`${quiz.timeLimit} minutes`}
                        >
                          {quiz.timeLimit}
                        </div>
                        <div className="text-sm text-gray-600">Minutes</div>
                      </div>
                    </div>

                    {quiz.completed && quiz.score !== undefined && (
                      <div
                        className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                        role="region"
                        aria-labelledby="previous-attempt"
                      >
                        <h4 id="previous-attempt" className="font-semibold text-gray-900 mb-2">
                          Previous Attempt
                        </h4>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Your Score:</span>
                          <span
                            className={`font-bold text-lg ${quiz.score >= 80 ? "text-green-600" : "text-orange-600"}`}
                            aria-label={`Previous score: ${quiz.score} percent`}
                          >
                            {quiz.score}%
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">Instructions:</h4>
                      <ul className="text-sm text-gray-600 space-y-2" role="list">
                        <li>• Read each question carefully before selecting your answer</li>
                        <li>• You can navigate between questions using the Next/Previous buttons</li>
                        <li>• Make sure to review all your answers before submitting</li>
                        <li>• You need 80% or higher to pass this quiz</li>
                      </ul>
                    </div>

                    <Button
                      size="lg"
                      className="w-full bg-blue-500 hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      onClick={startQuiz}
                      aria-describedby="quiz-instructions"
                    >
                      {quiz.completed ? "Retake Quiz" : "Start Quiz"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900">Quiz Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Questions</span>
                    <span className="font-medium text-gray-900">{quiz.questionCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time Limit</span>
                    <span className="font-medium text-gray-900">{quiz.timeLimit} min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Passing Score</span>
                    <span className="font-medium text-gray-900">80%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category</span>
                    <span className="font-medium text-gray-900">{quiz.category}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Need to Study?</h3>
                  <p className="text-sm text-gray-600 mb-4">Review the course material before taking the quiz.</p>
                  <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/courses">View Courses</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (showResults) {
    const score = calculateScore()
    const passed = score >= 80

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <Card className="bg-white border-gray-200">
            <CardHeader className="text-center">
              <div
                className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
                  passed ? "bg-green-100" : "bg-orange-100"
                }`}
                aria-hidden="true"
              >
                <span className={`text-xl sm:text-2xl ${passed ? "text-green-600" : "text-orange-600"}`}>
                  {passed ? "✓" : "!"}
                </span>
              </div>
              <CardTitle className="text-xl sm:text-2xl text-gray-900">Quiz Complete!</CardTitle>
              <p className="text-gray-600">Here are your results for {quiz.title}</p>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6 sm:mb-8">
                <div
                  className={`text-3xl sm:text-4xl font-bold mb-2 ${passed ? "text-green-600" : "text-orange-600"}`}
                  aria-label={`Final score: ${score} percent`}
                >
                  {score}%
                </div>
                <div className="text-base sm:text-lg text-gray-600 mb-4">
                  {selectedAnswers.filter((answer, index) => answer === MOCK_QUESTIONS[index]?.correctAnswer).length}{" "}
                  out of {MOCK_QUESTIONS.length} correct
                </div>
                <Badge
                  className={passed ? "bg-green-600 text-white" : "bg-orange-600 text-white"}
                  aria-label={passed ? "Quiz passed" : "Quiz needs review"}
                >
                  {passed ? "Passed" : "Needs Review"}
                </Badge>
              </div>

              <div className="space-y-4 mb-6 sm:mb-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">Question Review:</h3>
                <div role="list" aria-label="Question review results">
                  {MOCK_QUESTIONS.map((question, index) => {
                    const isCorrect = selectedAnswers[index] === question.correctAnswer
                    return (
                      <div
                        key={question.id}
                        className={`p-4 rounded-lg border ${
                          isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                        }`}
                        role="listitem"
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium ${
                              isCorrect ? "bg-green-600 text-white" : "bg-red-600 text-white"
                            }`}
                            aria-label={isCorrect ? "Correct answer" : "Incorrect answer"}
                          >
                            {isCorrect ? "✓" : "✗"}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 mb-2">{question.question}</h4>
                            <p className="text-sm text-gray-600 mb-2">
                              <strong>Your answer:</strong> {question.options[selectedAnswers[index]] || "Not answered"}
                            </p>
                            {!isCorrect && (
                              <p className="text-sm text-gray-600 mb-2">
                                <strong>Correct answer:</strong> {question.options[question.correctAnswer]}
                              </p>
                            )}
                            <p className="text-sm text-gray-600">{question.explanation}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-blue-500 hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  onClick={startQuiz}
                >
                  Retake Quiz
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 bg-transparent"
                  asChild
                >
                  <Link href="/quizzes">Back to Quizzes</Link>
                </Button>
                {!passed && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 bg-transparent"
                    asChild
                  >
                    <Link href="/courses">Study More</Link>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const currentQ = MOCK_QUESTIONS[currentQuestion]
  const progress = ((currentQuestion + 1) / MOCK_QUESTIONS.length) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Quiz Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{quiz.title}</h1>
            <div
              className={`text-lg font-mono ${timeRemaining < 300 ? "text-red-600" : "text-gray-900"}`}
              aria-live="polite"
              aria-label={`Time remaining: ${formatTime(timeRemaining)}`}
            >
              {formatTime(timeRemaining)}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
            <span className="text-sm text-gray-600">
              Question {currentQuestion + 1} of {MOCK_QUESTIONS.length}
            </span>
            <div className="flex-1">
              <Progress
                value={progress}
                className="h-2"
                aria-label={`Quiz progress: ${Math.round(progress)}% complete`}
              />
            </div>
          </div>
        </div>

        <Card className="bg-white border-gray-200 mb-6" role="main" aria-labelledby="current-question">
          <CardHeader>
            <CardTitle id="current-question" className="text-lg sm:text-xl text-gray-900">
              {currentQ.question}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <fieldset>
              <legend className="sr-only">Select your answer</legend>
              <div className="space-y-3">
                {currentQ.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full p-3 sm:p-4 text-left rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                      selectedAnswers[currentQuestion] === index
                        ? "bg-blue-50 border-blue-300 text-blue-900"
                        : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                    }`}
                    aria-pressed={selectedAnswers[currentQuestion] === index}
                    role="radio"
                    aria-checked={selectedAnswers[currentQuestion] === index}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                          selectedAnswers[currentQuestion] === index ? "bg-blue-500 border-blue-500" : "border-gray-300"
                        }`}
                        aria-hidden="true"
                      >
                        {selectedAnswers[currentQuestion] === index && (
                          <div className="w-full h-full rounded-full bg-white scale-50"></div>
                        )}
                      </div>
                      <span className="text-sm sm:text-base">{option}</span>
                    </div>
                  </button>
                ))}
              </div>
            </fieldset>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={handlePreviousQuestion}
            disabled={currentQuestion === 0}
            className="w-full sm:w-auto focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 bg-transparent"
            aria-label="Go to previous question"
          >
            Previous
          </Button>

          <div
            className="flex gap-1 sm:gap-2 flex-wrap justify-center"
            role="navigation"
            aria-label="Question navigation"
          >
            {MOCK_QUESTIONS.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  index === currentQuestion
                    ? "bg-blue-500 text-white"
                    : selectedAnswers[index] !== undefined
                      ? "bg-green-100 text-green-700 border border-green-300"
                      : "bg-gray-100 text-gray-600 border border-gray-300 hover:bg-gray-200"
                }`}
                aria-label={`Go to question ${index + 1}${selectedAnswers[index] !== undefined ? " (answered)" : ""}`}
                aria-current={index === currentQuestion ? "step" : undefined}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {currentQuestion === MOCK_QUESTIONS.length - 1 ? (
            <Button
              className="bg-green-600 hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 w-full sm:w-auto"
              onClick={handleSubmitQuiz}
              disabled={selectedAnswers.length !== MOCK_QUESTIONS.length}
              aria-label="Submit quiz for grading"
            >
              Submit Quiz
            </Button>
          ) : (
            <Button
              onClick={handleNextQuestion}
              disabled={selectedAnswers[currentQuestion] === undefined}
              className="bg-blue-500 hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full sm:w-auto"
              aria-label="Go to next question"
            >
              Next
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
