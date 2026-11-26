"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  BookOpen,
  Calendar,
  Users,
  GraduationCap,
  ClipboardList,
  FileText,
  Award,
  Settings,
  ChevronDown,
  X,
  LayoutDashboard,
  Building2,
} from "lucide-react"

interface SidebarProps {
  onClose?: () => void
}

const menuItems = [
  {
    title: "首页",
    icon: LayoutDashboard,
    href: "/",
  },
  {
    title: "学科专业建设",
    icon: Building2,
    children: [
      { title: "培养方案管理", href: "/curriculum" },
      { title: "课程教学计划", href: "/course-plan" },
      { title: "教材建设", href: "/textbook" },
      { title: "学科建设规划", href: "/discipline-plan" },
    ],
  },
  {
    title: "教学计划管理",
    icon: Calendar,
    children: [
      { title: "校历管理", href: "/calendar" },
      { title: "智能排课", href: "/scheduling" },
      { title: "调停课管理", href: "/class-adjustment" },
      { title: "教室管理", href: "/classroom" },
    ],
  },
  {
    title: "教学运行管理",
    icon: BookOpen,
    children: [
      { title: "课堂教学", href: "/classroom-teaching" },
      { title: "选修课服务", href: "/elective" },
      { title: "自习课管理", href: "/self-study" },
      { title: "课程总结", href: "/course-summary" },
    ],
  },
  {
    title: "教师管理",
    icon: Users,
    children: [
      { title: "教师信息", href: "/teacher-info" },
      { title: "资格认证", href: "/certification" },
      { title: "培训管理", href: "/training" },
      { title: "工作量统计", href: "/workload" },
    ],
  },
  {
    title: "学籍管理",
    icon: GraduationCap,
    children: [
      { title: "学籍信息", href: "/student-info" },
      { title: "学籍异动", href: "/status-change" },
      { title: "毕业管理", href: "/graduation" },
      { title: "研究生推免", href: "/postgraduate" },
    ],
  },
  {
    title: "训练考核",
    icon: ClipboardList,
    children: [
      { title: "考核计划", href: "/exam-plan" },
      { title: "成绩管理", href: "/score" },
      { title: "补缓考申请", href: "/makeup-exam" },
    ],
  },
  {
    title: "教学研究",
    icon: FileText,
    children: [
      { title: "课题管理", href: "/research" },
      { title: "成果管理", href: "/achievement" },
    ],
  },
  {
    title: "评优评先",
    icon: Award,
    href: "/awards",
  },
  {
    title: "系统设置",
    icon: Settings,
    href: "/settings",
  },
]

export function Sidebar({ onClose }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>(["教学计划管理"])

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) => (prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]))
  }

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Logo Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
            <GraduationCap className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-semibold">教学管理系统</h1>
            <p className="text-xs text-sidebar-foreground/60">Teaching Management</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1 hover:bg-sidebar-accent rounded">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.title}>
              {item.children ? (
                <div>
                  <button
                    onClick={() => toggleExpand(item.title)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors",
                      "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      expandedItems.includes(item.title) && "bg-sidebar-accent/50",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </div>
                    <ChevronDown
                      className={cn("h-4 w-4 transition-transform", expandedItems.includes(item.title) && "rotate-180")}
                    />
                  </button>
                  {expandedItems.includes(item.title) && (
                    <ul className="mt-1 ml-4 space-y-1 border-l border-sidebar-border pl-4">
                      {item.children.map((child) => (
                        <li key={child.title}>
                          <a
                            href={child.href}
                            className="block rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          >
                            {child.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                    "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    item.title === "首页" && "bg-sidebar-primary text-sidebar-primary-foreground",
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* User Info */}
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-sidebar-accent flex items-center justify-center">
            <span className="text-sm font-medium">张</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">张教授</p>
            <p className="text-xs text-sidebar-foreground/60 truncate">计算机科学系</p>
          </div>
        </div>
      </div>
    </div>
  )
}
