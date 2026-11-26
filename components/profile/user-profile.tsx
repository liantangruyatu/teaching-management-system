"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, Mail, Phone, Building2, GraduationCap, Award, BookOpen, FileText, Settings, Edit } from "lucide-react"

const userInfo = {
  name: "张教授",
  title: "教授",
  department: "计算机科学系",
  employeeId: "T20150001",
  email: "zhangprof@edu.cn",
  phone: "138****8888",
  office: "科技楼A305",
  research: ["人工智能", "机器学习", "数据挖掘"],
  qualification: "主讲教师",
  qualificationDate: "2018-09-01",
}

const recentActivities = [
  { title: "提交了《数据结构》期中考试成绩", time: "2小时前", type: "成绩" },
  { title: "完成了教学质量评估问卷", time: "昨天", type: "评估" },
  { title: "申请了调课 - 操作系统原理", time: "2天前", type: "调课" },
  { title: "上传了《计算机网络》课件", time: "3天前", type: "资源" },
]

const menuItems = [
  { icon: BookOpen, label: "我的课程", count: 5, href: "/courses" },
  { icon: FileText, label: "教学资源", count: 23, href: "/resources" },
  { icon: Award, label: "教学成果", count: 8, href: "/achievements" },
  { icon: GraduationCap, label: "指导学生", count: 12, href: "/students" },
  { icon: Settings, label: "账号设置", href: "/settings" },
]

export function UserProfile() {
  return (
    <div className="p-4 lg:p-6 space-y-4">
      {/* Profile Header */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-primary to-primary/80" />
        <CardContent className="relative pt-0 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
            <Avatar className="h-24 w-24 border-4 border-card">
              <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                {userInfo.name[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 sm:pb-2">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{userInfo.name}</h1>
                <Badge>{userInfo.title}</Badge>
              </div>
              <p className="text-muted-foreground">{userInfo.department}</p>
            </div>
            <Button variant="outline" className="sm:mb-2 bg-transparent">
              <Edit className="h-4 w-4 mr-2" />
              编辑资料
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Left Column - Info */}
        <div className="space-y-4">
          {/* Basic Info */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">基本信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">工号：{userInfo.employeeId}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{userInfo.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{userInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{userInfo.office}</span>
              </div>
            </CardContent>
          </Card>

          {/* Qualification */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">教师资格</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{userInfo.qualification}</p>
                    <p className="text-xs text-muted-foreground">认证时间：{userInfo.qualificationDate}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  有效
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Research Areas */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">研究方向</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {userInfo.research.map((area, i) => (
                  <Badge key={i} variant="secondary">
                    {area}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Activities & Menu */}
        <div className="lg:col-span-2 space-y-4">
          {/* Quick Menu */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">快捷功能</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {menuItems.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  {item.count && (
                    <Badge variant="secondary" className="text-xs">
                      {item.count}
                    </Badge>
                  )}
                </a>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">最近动态</CardTitle>
                <a href="#" className="text-sm text-primary hover:underline">
                  查看全部
                </a>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivities.map((activity, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <div>
                      <p className="text-sm">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {activity.type}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Workload Summary */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">本学期工作量</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">256</p>
                  <p className="text-sm text-muted-foreground">教学学时</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">5</p>
                  <p className="text-sm text-muted-foreground">授课门数</p>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <p className="text-2xl font-bold text-orange-600">12</p>
                  <p className="text-sm text-muted-foreground">指导学生</p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">3</p>
                  <p className="text-sm text-muted-foreground">教研项目</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
