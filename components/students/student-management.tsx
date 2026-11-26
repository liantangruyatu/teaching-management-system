"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Download, Upload, UserPlus, Mail, Phone, MoreHorizontal } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const students = [
  {
    id: "2023010101",
    name: "李明",
    gender: "男",
    class: "计算机2301班",
    major: "计算机科学与技术",
    grade: "2023级",
    status: "在读",
    phone: "138****1234",
    email: "liming@edu.cn",
    gpa: 3.85,
  },
  {
    id: "2023010102",
    name: "王芳",
    gender: "女",
    class: "计算机2301班",
    major: "计算机科学与技术",
    grade: "2023级",
    status: "在读",
    phone: "139****5678",
    email: "wangfang@edu.cn",
    gpa: 3.92,
  },
  {
    id: "2023010103",
    name: "张伟",
    gender: "男",
    class: "计算机2301班",
    major: "计算机科学与技术",
    grade: "2023级",
    status: "在读",
    phone: "137****9012",
    email: "zhangwei@edu.cn",
    gpa: 3.45,
  },
  {
    id: "2023010104",
    name: "刘洋",
    gender: "男",
    class: "计算机2302班",
    major: "计算机科学与技术",
    grade: "2023级",
    status: "休学",
    phone: "136****3456",
    email: "liuyang@edu.cn",
    gpa: 3.12,
  },
  {
    id: "2023010105",
    name: "陈静",
    gender: "女",
    class: "计算机2302班",
    major: "计算机科学与技术",
    grade: "2023级",
    status: "在读",
    phone: "135****7890",
    email: "chenjing@edu.cn",
    gpa: 3.78,
  },
  {
    id: "2022010201",
    name: "赵强",
    gender: "男",
    class: "计算机2201班",
    major: "软件工程",
    grade: "2022级",
    status: "在读",
    phone: "134****2345",
    email: "zhaoqiang@edu.cn",
    gpa: 3.65,
  },
]

export function StudentManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGrade, setSelectedGrade] = useState("all")

  const filteredStudents = students.filter((student) => {
    const matchSearch = student.name.includes(searchTerm) || student.id.includes(searchTerm)
    const matchGrade = selectedGrade === "all" || student.grade === selectedGrade
    return matchSearch && matchGrade
  })

  return (
    <div className="p-4 lg:p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">学生管理</h1>
          <p className="text-sm text-muted-foreground">查看和管理学生信息</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            导入
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            导出
          </Button>
          <Button size="sm">
            <UserPlus className="h-4 w-4 mr-2" />
            添加学生
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">总学生数</p>
            <p className="text-2xl font-bold mt-1">386</p>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600">+12</span> 本学期新增
            </p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">在读学生</p>
            <p className="text-2xl font-bold mt-1">378</p>
            <p className="text-xs text-muted-foreground mt-1">占比 97.9%</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">平均绩点</p>
            <p className="text-2xl font-bold mt-1">3.56</p>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600">+0.08</span> 较上学期
            </p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">学业预警</p>
            <p className="text-2xl font-bold mt-1 text-orange-600">8</p>
            <p className="text-xs text-muted-foreground mt-1">需要关注</p>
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
                placeholder="搜索学生姓名或学号..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={selectedGrade} onValueChange={setSelectedGrade}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="选择年级" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部年级</SelectItem>
                <SelectItem value="2023级">2023级</SelectItem>
                <SelectItem value="2022级">2022级</SelectItem>
                <SelectItem value="2021级">2021级</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="选择状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="active">在读</SelectItem>
                <SelectItem value="suspended">休学</SelectItem>
                <SelectItem value="graduated">毕业</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Student Table */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[250px]">学生信息</TableHead>
                  <TableHead>班级</TableHead>
                  <TableHead>专业</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>绩点</TableHead>
                  <TableHead>联系方式</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="text-sm">{student.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{student.class}</TableCell>
                    <TableCell>{student.major}</TableCell>
                    <TableCell>
                      <Badge variant={student.status === "在读" ? "default" : "secondary"}>{student.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <span className={student.gpa >= 3.5 ? "text-green-600 font-medium" : ""}>
                        {student.gpa.toFixed(2)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Mail className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>查看详情</DropdownMenuItem>
                          <DropdownMenuItem>成绩查询</DropdownMenuItem>
                          <DropdownMenuItem>学籍异动</DropdownMenuItem>
                          <DropdownMenuItem>发送消息</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination Info */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          显示 1-{filteredStudents.length} 条，共 {filteredStudents.length} 条记录
        </span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            上一页
          </Button>
          <Button variant="outline" size="sm" disabled>
            下一页
          </Button>
        </div>
      </div>
    </div>
  )
}
