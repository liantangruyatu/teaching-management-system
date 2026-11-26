"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Clock } from "lucide-react"

const tasks = [
  {
    title: "提交《数据结构》期中考试成绩",
    deadline: "2025-05-16",
    status: "urgent",
    completed: false,
  },
  {
    title: "审核2023级培养方案修订申请",
    deadline: "2025-05-18",
    status: "normal",
    completed: false,
  },
  {
    title: "填写教学工作量确认表",
    deadline: "2025-05-20",
    status: "normal",
    completed: false,
  },
  {
    title: "上传《操作系统》课程教案",
    deadline: "2025-05-15",
    status: "overdue",
    completed: false,
  },
  {
    title: "提交教学研究课题中期报告",
    deadline: "2025-05-10",
    status: "completed",
    completed: true,
  },
]

const statusConfig = {
  urgent: { label: "紧急", color: "bg-orange-100 text-orange-700" },
  normal: { label: "待办", color: "bg-blue-100 text-blue-700" },
  overdue: { label: "已逾期", color: "bg-red-100 text-red-700" },
  completed: { label: "已完成", color: "bg-green-100 text-green-700" },
}

export function TaskList() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">待办事项</CardTitle>
          <Badge variant="secondary" className="font-normal">
            {tasks.filter((t) => !t.completed).length} 待处理
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {tasks.map((task, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-colors ${
              task.completed ? "opacity-60" : ""
            }`}
          >
            {task.completed ? (
              <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
            ) : (
              <Circle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className={`text-sm ${task.completed ? "line-through" : ""}`}>{task.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge className={statusConfig[task.status].color} variant="secondary">
                  {statusConfig[task.status].label}
                </Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {task.deadline}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
