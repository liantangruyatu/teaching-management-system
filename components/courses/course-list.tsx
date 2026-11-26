"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Search, Filter, Plus, BookOpen, Users, Clock, FileText, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const courses = [
  {
    id: 1,
    name: "数据结构与算法",
    code: "CS2301",
    credits: 4,
    hours: 64,
    completedHours: 48,
    type: "必修",
    semester: "2024-2025-2",
    students: 45,
    classes: ["计算机2301班"],
    status: "进行中",
  },
  {
    id: 2,
    name: "操作系统原理",
    code: "CS2302",
    credits: 3.5,
    hours: 56,
    completedHours: 38,
    type: "必修",
    semester: "2024-2025-2",
    students: 42,
    classes: ["计算机2302班"],
    status: "进行中",
  },
  {
    id: 3,
    name: "计算机网络",
    code: "CS2303",
    credits: 3,
    hours: 48,
    completedHours: 29,
    type: "必修",
    semester: "2024-2025-2",
    students: 87,
    classes: ["计算机2301班", "计算机2302班"],
    status: "进行中",
  },
  {
    id: 4,
    name: "数据库系统",
    code: "CS2304",
    credits: 3,
    hours: 48,
    completedHours: 39,
    type: "必修",
    semester: "2024-2025-2",
    students: 40,
    classes: ["计算机2303班"],
    status: "进行中",
  },
  {
    id: 5,
    name: "软件工程",
    code: "CS2305",
    credits: 2.5,
    hours: 40,
    completedHours: 40,
    type: "选修",
    semester: "2024-2025-2",
    students: 35,
    classes: ["计算机2302班"],
    status: "已结课",
  },
]

export function CourseList() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCourses = courses.filter(
    (course) => course.name.includes(searchTerm) || course.code.includes(searchTerm),
  )

  return (
    <div className="p-4 lg:p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">课程管理</h1>
          <p className="text-sm text-muted-foreground">管理您的教学课程</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          新建课程
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <BookOpen className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{courses.length}</p>
              <p className="text-sm text-muted-foreground">总课程数</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <Users className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">249</p>
              <p className="text-sm text-muted-foreground">总学生数</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="bg-orange-100 p-2 rounded-lg">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">194</p>
              <p className="text-sm text-muted-foreground">已完成学时</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <FileText className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">16</p>
              <p className="text-sm text-muted-foreground">总学分</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="搜索课程名称或编号..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              筛选
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Course List */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">全部课程</TabsTrigger>
          <TabsTrigger value="ongoing">进行中</TabsTrigger>
          <TabsTrigger value="completed">已结课</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-4 space-y-3">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold truncate">{course.name}</h3>
                      <Badge variant={course.type === "必修" ? "default" : "secondary"}>{course.type}</Badge>
                      <Badge variant={course.status === "进行中" ? "outline" : "secondary"}>{course.status}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span>课程编号：{course.code}</span>
                      <span>学分：{course.credits}</span>
                      <span>学时：{course.hours}</span>
                      <span>学生：{course.students}人</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                      <span>授课班级：</span>
                      {course.classes.map((cls, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {cls}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 lg:w-[200px]">
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">进度</span>
                        <span className="font-medium">{Math.round((course.completedHours / course.hours) * 100)}%</span>
                      </div>
                      <Progress value={(course.completedHours / course.hours) * 100} className="h-2" />
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>查看详情</DropdownMenuItem>
                        <DropdownMenuItem>学生名单</DropdownMenuItem>
                        <DropdownMenuItem>成绩管理</DropdownMenuItem>
                        <DropdownMenuItem>教学资源</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="ongoing" className="mt-4 space-y-3">
          {filteredCourses
            .filter((c) => c.status === "进行中")
            .map((course) => (
              <Card key={course.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{course.name}</h3>
                      <p className="text-sm text-muted-foreground">{course.code}</p>
                    </div>
                    <Badge>进行中</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>
        <TabsContent value="completed" className="mt-4 space-y-3">
          {filteredCourses
            .filter((c) => c.status === "已结课")
            .map((course) => (
              <Card key={course.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{course.name}</h3>
                      <p className="text-sm text-muted-foreground">{course.code}</p>
                    </div>
                    <Badge variant="secondary">已结课</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
