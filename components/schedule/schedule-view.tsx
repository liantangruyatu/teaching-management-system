"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, ChevronRight, Download, Printer, Calendar } from "lucide-react"

const weekDays = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]
const timeSlots = [
  { id: 1, label: "第1-2节", time: "08:00-09:40" },
  { id: 2, label: "第3-4节", time: "10:00-11:40" },
  { id: 3, label: "第5-6节", time: "14:00-15:40" },
  { id: 4, label: "第7-8节", time: "16:00-17:40" },
  { id: 5, label: "第9-10节", time: "19:00-20:40" },
]

const scheduleData: Record<
  string,
  Record<number, { course: string; location: string; class: string; color: string }>
> = {
  周一: {
    1: {
      course: "数据结构与算法",
      location: "A301",
      class: "计算机2301",
      color: "bg-blue-100 border-blue-300 text-blue-800",
    },
    3: {
      course: "操作系统原理",
      location: "B205",
      class: "计算机2302",
      color: "bg-green-100 border-green-300 text-green-800",
    },
  },
  周二: {
    2: {
      course: "计算机网络",
      location: "C102",
      class: "计算机2301-02",
      color: "bg-purple-100 border-purple-300 text-purple-800",
    },
    4: {
      course: "数据库系统",
      location: "A405",
      class: "计算机2303",
      color: "bg-orange-100 border-orange-300 text-orange-800",
    },
  },
  周三: {
    1: {
      course: "数据结构与算法",
      location: "A301",
      class: "计算机2301",
      color: "bg-blue-100 border-blue-300 text-blue-800",
    },
    3: {
      course: "软件工程",
      location: "B301",
      class: "计算机2302",
      color: "bg-pink-100 border-pink-300 text-pink-800",
    },
  },
  周四: {
    2: {
      course: "操作系统原理",
      location: "B205",
      class: "计算机2302",
      color: "bg-green-100 border-green-300 text-green-800",
    },
    4: {
      course: "计算机网络",
      location: "C102",
      class: "计算机2301-02",
      color: "bg-purple-100 border-purple-300 text-purple-800",
    },
  },
  周五: {
    1: {
      course: "数据库系统",
      location: "A405",
      class: "计算机2303",
      color: "bg-orange-100 border-orange-300 text-orange-800",
    },
    3: {
      course: "软件工程",
      location: "B301",
      class: "计算机2302",
      color: "bg-pink-100 border-pink-300 text-pink-800",
    },
  },
}

export function ScheduleView() {
  const [currentWeek, setCurrentWeek] = useState(12)
  const [viewMode, setViewMode] = useState("week")

  return (
    <div className="p-4 lg:p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">课程表</h1>
          <p className="text-sm text-muted-foreground">2024-2025学年第二学期</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Printer className="h-4 w-4 mr-2" />
            打印
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            导出
          </Button>
        </div>
      </div>

      {/* Controls */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => setCurrentWeek((w) => Math.max(1, w - 1))}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg">
                <Calendar className="h-4 w-4" />
                <span className="font-medium">第 {currentWeek} 周</span>
              </div>
              <Button variant="outline" size="icon" onClick={() => setCurrentWeek((w) => Math.min(20, w + 1))}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Select defaultValue="self">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="选择视图" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="self">我的课表</SelectItem>
                  <SelectItem value="class">班级课表</SelectItem>
                  <SelectItem value="room">教室课表</SelectItem>
                </SelectContent>
              </Select>
              <Tabs value={viewMode} onValueChange={setViewMode}>
                <TabsList className="grid w-[160px] grid-cols-2">
                  <TabsTrigger value="week">周视图</TabsTrigger>
                  <TabsTrigger value="day">日视图</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schedule Grid */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="p-3 text-left text-sm font-medium w-[100px]">时间</th>
                  {weekDays.slice(0, 5).map((day) => (
                    <th key={day} className="p-3 text-center text-sm font-medium">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((slot) => (
                  <tr key={slot.id} className="border-b last:border-0">
                    <td className="p-3 align-top">
                      <div className="text-sm font-medium">{slot.label}</div>
                      <div className="text-xs text-muted-foreground">{slot.time}</div>
                    </td>
                    {weekDays.slice(0, 5).map((day) => {
                      const course = scheduleData[day]?.[slot.id]
                      return (
                        <td key={day} className="p-2 align-top h-24">
                          {course && (
                            <div
                              className={`h-full p-2 rounded-lg border ${course.color} cursor-pointer hover:shadow-md transition-shadow`}
                            >
                              <div className="text-sm font-medium truncate">{course.course}</div>
                              <div className="text-xs mt-1 opacity-80">{course.location}</div>
                              <div className="text-xs opacity-70">{course.class}</div>
                            </div>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-sm">
        <span className="text-muted-foreground">图例：</span>
        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
          数据结构
        </Badge>
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          操作系统
        </Badge>
        <Badge variant="secondary" className="bg-purple-100 text-purple-800">
          计算机网络
        </Badge>
        <Badge variant="secondary" className="bg-orange-100 text-orange-800">
          数据库系统
        </Badge>
        <Badge variant="secondary" className="bg-pink-100 text-pink-800">
          软件工程
        </Badge>
      </div>
    </div>
  )
}
