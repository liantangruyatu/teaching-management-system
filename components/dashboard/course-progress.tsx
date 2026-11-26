"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const courses = [
  { name: "数据结构与算法", progress: 75, total: 48, completed: 36 },
  { name: "操作系统原理", progress: 68, total: 64, completed: 44 },
  { name: "计算机网络", progress: 60, total: 48, completed: 29 },
  { name: "数据库系统", progress: 82, total: 32, completed: 26 },
]

export function CourseProgress() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">课程进度</CardTitle>
          <a href="/courses" className="text-sm text-primary hover:underline">
            查看全部
          </a>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {courses.map((course, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium truncate">{course.name}</span>
              <span className="text-muted-foreground shrink-0 ml-2">
                {course.completed}/{course.total}学时
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={course.progress} className="flex-1 h-2" />
              <span className="text-sm font-medium w-12 text-right">{course.progress}%</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
