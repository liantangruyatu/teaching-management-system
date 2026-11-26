"use client"

import { QuickActions } from "./dashboard/quick-actions"
import { StatsCards } from "./dashboard/stats-cards"
import { TodaySchedule } from "./dashboard/today-schedule"
import { RecentNotices } from "./dashboard/recent-notices"
import { TaskList } from "./dashboard/task-list"
import { CourseProgress } from "./dashboard/course-progress"

export function Dashboard() {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-6 text-primary-foreground">
        <h2 className="text-xl font-semibold mb-1">欢迎回来，张教授</h2>
        <p className="text-primary-foreground/80 text-sm">今天是2025年5月15日 星期四，第12教学周</p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary-foreground/80" />
            <span>今日课程: 3节</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>待办事项: 5项</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Stats Overview */}
      <StatsCards />

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <TodaySchedule />
        <RecentNotices />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TaskList />
        <CourseProgress />
      </div>
    </div>
  )
}
