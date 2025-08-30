"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { NAVIGATION_ITEMS } from "@/lib/constants"

export function Sidebar() {
  const pathname = usePathname()

  return (
    <Card className="bg-white border-gray-200">
      <CardHeader>
        <CardTitle className="text-gray-900 text-lg">Navigation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {NAVIGATION_ITEMS.map((item) => (
          <Button
            key={item.href}
            variant="ghost"
            className={cn(
              "w-full justify-start hover:bg-blue-50",
              pathname === item.href ? "text-blue-600 bg-blue-50" : "text-gray-600",
            )}
            asChild
          >
            <Link href={item.href}>{item.label}</Link>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
