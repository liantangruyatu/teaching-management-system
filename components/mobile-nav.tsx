"use client"

import { cn } from "@/lib/utils"
import { LayoutDashboard, Calendar, BookOpen, User, MoreHorizontal } from "lucide-react"

const navItems = [
  { icon: LayoutDashboard, label: "首页", href: "/", active: true },
  { icon: Calendar, label: "课表", href: "/schedule" },
  { icon: BookOpen, label: "课程", href: "/courses" },
  { icon: User, label: "我的", href: "/profile" },
  { icon: MoreHorizontal, label: "更多", href: "/more" },
]

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card lg:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 flex-1 py-2",
              item.active ? "text-primary" : "text-muted-foreground",
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs">{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}
