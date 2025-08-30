"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { MOCK_USER } from "@/lib/constants"

export default function SettingsPage() {
  const [formData, setFormData] = useState({
    name: MOCK_USER.name,
    email: MOCK_USER.email,
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    courseReminders: true,
    quizReminders: false,
    achievementAlerts: true,
    weeklyProgress: true,
  })

  const [preferences, setPreferences] = useState({
    darkMode: false,
    autoplay: true,
    soundEffects: true,
    showHints: true,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications({
      ...notifications,
      [key]: value,
    })
  }

  const handlePreferenceChange = (key: string, value: boolean) => {
    setPreferences({
      ...preferences,
      [key]: value,
    })
  }

  const handleSaveProfile = () => {
    // Mock save functionality
    console.log("[v0] Saving profile:", formData)
    alert("Profile updated successfully!")
  }

  const handleSaveNotifications = () => {
    // Mock save functionality
    console.log("[v0] Saving notifications:", notifications)
    alert("Notification preferences updated!")
  }

  const handleSavePreferences = () => {
    // Mock save functionality
    console.log("[v0] Saving preferences:", preferences)
    alert("Preferences updated!")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Settings</h1>
          <p className="text-lg text-gray-600">Manage your account settings and preferences</p>
        </div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Profile Information</CardTitle>
              <p className="text-gray-600">Update your personal information and account details</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input
                      id="currentPassword"
                      name="currentPassword"
                      type="password"
                      value={formData.currentPassword}
                      onChange={handleInputChange}
                      placeholder="Enter current password"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input
                      id="newPassword"
                      name="newPassword"
                      type="password"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      placeholder="Enter new password"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-blue-500 hover:bg-blue-600" onClick={handleSaveProfile}>
                  Save Profile Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Notification Preferences</CardTitle>
              <p className="text-gray-600">Choose what notifications you want to receive</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="emailNotifications" className="text-base font-medium">
                      Email Notifications
                    </Label>
                    <p className="text-sm text-gray-600">Receive general updates via email</p>
                  </div>
                  <Switch
                    id="emailNotifications"
                    checked={notifications.emailNotifications}
                    onCheckedChange={(value) => handleNotificationChange("emailNotifications", value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="courseReminders" className="text-base font-medium">
                      Course Reminders
                    </Label>
                    <p className="text-sm text-gray-600">Get reminded to continue your courses</p>
                  </div>
                  <Switch
                    id="courseReminders"
                    checked={notifications.courseReminders}
                    onCheckedChange={(value) => handleNotificationChange("courseReminders", value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="quizReminders" className="text-base font-medium">
                      Quiz Reminders
                    </Label>
                    <p className="text-sm text-gray-600">Reminders to take practice quizzes</p>
                  </div>
                  <Switch
                    id="quizReminders"
                    checked={notifications.quizReminders}
                    onCheckedChange={(value) => handleNotificationChange("quizReminders", value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="achievementAlerts" className="text-base font-medium">
                      Achievement Alerts
                    </Label>
                    <p className="text-sm text-gray-600">Get notified when you earn new achievements</p>
                  </div>
                  <Switch
                    id="achievementAlerts"
                    checked={notifications.achievementAlerts}
                    onCheckedChange={(value) => handleNotificationChange("achievementAlerts", value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="weeklyProgress" className="text-base font-medium">
                      Weekly Progress Reports
                    </Label>
                    <p className="text-sm text-gray-600">Receive weekly summaries of your learning progress</p>
                  </div>
                  <Switch
                    id="weeklyProgress"
                    checked={notifications.weeklyProgress}
                    onCheckedChange={(value) => handleNotificationChange("weeklyProgress", value)}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-blue-500 hover:bg-blue-600" onClick={handleSaveNotifications}>
                  Save Notification Settings
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Learning Preferences */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Learning Preferences</CardTitle>
              <p className="text-gray-600">Customize your learning experience</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="darkMode" className="text-base font-medium">
                      Dark Mode
                    </Label>
                    <p className="text-sm text-gray-600">Use dark theme for better viewing in low light</p>
                  </div>
                  <Switch
                    id="darkMode"
                    checked={preferences.darkMode}
                    onCheckedChange={(value) => handlePreferenceChange("darkMode", value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="autoplay" className="text-base font-medium">
                      Autoplay Videos
                    </Label>
                    <p className="text-sm text-gray-600">Automatically play course videos</p>
                  </div>
                  <Switch
                    id="autoplay"
                    checked={preferences.autoplay}
                    onCheckedChange={(value) => handlePreferenceChange("autoplay", value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="soundEffects" className="text-base font-medium">
                      Sound Effects
                    </Label>
                    <p className="text-sm text-gray-600">Play sounds for interactions and achievements</p>
                  </div>
                  <Switch
                    id="soundEffects"
                    checked={preferences.soundEffects}
                    onCheckedChange={(value) => handlePreferenceChange("soundEffects", value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="showHints" className="text-base font-medium">
                      Show Hints
                    </Label>
                    <p className="text-sm text-gray-600">Display helpful hints during quizzes</p>
                  </div>
                  <Switch
                    id="showHints"
                    checked={preferences.showHints}
                    onCheckedChange={(value) => handlePreferenceChange("showHints", value)}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-blue-500 hover:bg-blue-600" onClick={handleSavePreferences}>
                  Save Preferences
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Account Actions */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Account Actions</CardTitle>
              <p className="text-gray-600">Manage your account and data</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">Export Learning Data</h4>
                    <p className="text-sm text-gray-600">Download your progress and quiz results</p>
                  </div>
                  <Button variant="outline">Export Data</Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <h4 className="font-medium text-red-900">Delete Account</h4>
                    <p className="text-sm text-red-600">Permanently delete your account and all data</p>
                  </div>
                  <Button variant="destructive">Delete Account</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
