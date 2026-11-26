"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users } from "lucide-react"

const scheduleItems = [
  {
    time: "08:00 - 09:40",
    course: "数据结构与算法",
    location: "教学楼A301",
    class: "计算机2301班",
    students: 45,
    status: "已完成",
    statusColor: "bg-muted text-muted-foreground",
  },
  {
    time: "10:00 - 11:40",
    course: "操作系统原理",
    location: "教学楼B205",
    class: "计算机2302班",
    students: 42,
    status: "进行中",
    statusColor: "bg-primary text-primary-foreground",
  },
  {
    time: "14:00 - 15:40",
    course: "计算机网络",
    location: "实验楼C102",
    class: "计算机2301-2302班",
    students: 87,
    status: "待上课",
    statusColor: "bg-secondary text-secondary-foreground",
  },
]

export function TodaySchedule() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">今日课程</CardTitle>
          <a href="/schedule" className="text-sm text-primary hover:underline">
            查看完整课表
          </a>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {scheduleItems.map((item, index) => (
          <div key={index} className="flex gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
            <div className="flex flex-col items-center justify-center min-w-[60px] text-center">
              <span className="text-xs text-muted-foreground">{item.time.split(" - ")[0]}</span>
              <div className="h-4 w-px bg-border my-1" />
              <span className="text-xs text-muted-foreground">{item.time.split(" - ")[1]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium truncate">{item.course}</h4>
                <Badge className={item.statusColor} variant="secondary">
                  {item.status}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {item.location}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {item.class} ({item.students}人)
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
