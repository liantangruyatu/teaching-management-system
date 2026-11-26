"use client"

import { Bell, Search, Menu, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface TopHeaderProps {
  onMenuClick: () => void
}

export function TopHeader({ onMenuClick }: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="flex h-14 items-center justify-between px-4 lg:px-6">
        {/* Mobile Menu Button */}
        <button onClick={onMenuClick} className="lg:hidden p-2 -ml-2 hover:bg-muted rounded-lg">
          <Menu className="h-5 w-5" />
        </button>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="搜索课程、教师、学生..." className="pl-9 bg-secondary border-0 focus-visible:ring-1" />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <MessageSquare className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
              3
            </Badge>
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
              5
            </Badge>
          </Button>
          <div className="hidden lg:flex items-center gap-3 ml-2 pl-4 border-l border-border">
            <div className="text-right">
              <p className="text-sm font-medium">2024-2025学年第二学期</p>
              <p className="text-xs text-muted-foreground">第12周</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
