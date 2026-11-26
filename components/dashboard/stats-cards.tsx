"use client"

import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, FileCheck, Clock } from "lucide-react"

const stats = [
  {
    title: "本学期课程",
    value: "12",
    unit: "门",
    change: "+2",
    changeLabel: "较上学期",
    icon: BookOpen,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    title: "授课学生",
    value: "386",
    unit: "人",
    change: "+45",
    changeLabel: "较上学期",
    icon: Users,
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    title: "已完成课时",
    value: "96",
    unit: "节",
    change: "68%",
    changeLabel: "完成度",
    icon: FileCheck,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    title: "本周教学",
    value: "18",
    unit: "学时",
    change: "正常",
    changeLabel: "工作量",
    icon: Clock,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-bold">{stat.value}</span>
                  <span className="text-sm text-muted-foreground">{stat.unit}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className={stat.color}>{stat.change}</span> {stat.changeLabel}
                </p>
              </div>
              <div className={`${stat.bg} p-2 rounded-lg`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
