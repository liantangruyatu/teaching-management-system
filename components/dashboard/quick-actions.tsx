"use client"

import { Calendar, FileText, Users, ClipboardCheck, BookOpen, GraduationCap, BarChart3, Settings } from "lucide-react"

const actions = [
  { icon: Calendar, label: "课表查询", color: "bg-blue-500", href: "/schedule" },
  { icon: FileText, label: "调课申请", color: "bg-orange-500", href: "/class-adjustment" },
  { icon: ClipboardCheck, label: "成绩录入", color: "bg-green-500", href: "/score-entry" },
  { icon: Users, label: "学生管理", color: "bg-purple-500", href: "/students" },
  { icon: BookOpen, label: "教学资源", color: "bg-pink-500", href: "/resources" },
  { icon: GraduationCap, label: "毕业审核", color: "bg-cyan-500", href: "/graduation" },
  { icon: BarChart3, label: "数据统计", color: "bg-amber-500", href: "/statistics" },
  { icon: Settings, label: "系统设置", color: "bg-slate-500", href: "/settings" },
]

export function QuickActions() {
  return (
    <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
      {actions.map((action) => (
        <a
          key={action.label}
          href={action.href}
          className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card hover:bg-muted transition-colors group"
        >
          <div className={`${action.color} p-2.5 rounded-xl text-white group-hover:scale-110 transition-transform`}>
            <action.icon className="h-5 w-5" />
          </div>
          <span className="text-xs text-center text-card-foreground">{action.label}</span>
        </a>
      ))}
    </div>
  )
}
