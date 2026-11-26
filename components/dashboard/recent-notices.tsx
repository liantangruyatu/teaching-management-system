"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, Pin } from "lucide-react"

const notices = [
  {
    title: "关于2024-2025学年第二学期期末考试安排的通知",
    date: "2025-05-15",
    type: "重要",
    pinned: true,
  },
  {
    title: "教学质量评估系统开放通知",
    date: "2025-05-14",
    type: "通知",
    pinned: true,
  },
  {
    title: "关于开展2025年度教学成果奖申报工作的通知",
    date: "2025-05-13",
    type: "公告",
    pinned: false,
  },
  {
    title: "下学期教学任务安排工作启动",
    date: "2025-05-12",
    type: "通知",
    pinned: false,
  },
]

export function RecentNotices() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Bell className="h-4 w-4" />
            通知公告
          </CardTitle>
          <a href="/notices" className="text-sm text-primary hover:underline">
            查看全部
          </a>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {notices.map((notice, index) => (
          <a key={index} href="#" className="block p-3 rounded-lg hover:bg-muted transition-colors">
            <div className="flex items-start gap-2">
              {notice.pinned && <Pin className="h-3 w-3 text-primary shrink-0 mt-1" />}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium truncate">{notice.title}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={notice.type === "重要" ? "destructive" : "secondary"} className="text-xs">
                    {notice.type}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{notice.date}</span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </CardContent>
    </Card>
  )
}
