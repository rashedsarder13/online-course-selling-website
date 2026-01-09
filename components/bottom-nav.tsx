"use client"

import Link from "next/link"
import { Home, BookOpen, ShoppingCart, User, Menu } from "lucide-react"
import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function BottomNav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border/40">
      <div className="flex items-center justify-around h-16 px-2">
        <Link
          href="/"
          className="flex flex-col items-center justify-center w-14 h-14 hover:bg-muted rounded-lg transition-colors"
        >
          <Home className="h-5 w-5" />
          <span className="text-xs mt-0.5">Home</span>
        </Link>

        <Link
          href="/courses"
          className="flex flex-col items-center justify-center w-14 h-14 hover:bg-muted rounded-lg transition-colors"
        >
          <BookOpen className="h-5 w-5" />
          <span className="text-xs mt-0.5">Courses</span>
        </Link>

        <Link
          href="/cart"
          className="flex flex-col items-center justify-center w-14 h-14 hover:bg-muted rounded-lg transition-colors"
        >
          <ShoppingCart className="h-5 w-5" />
          <span className="text-xs mt-0.5">Cart</span>
        </Link>

        <Link
          href="/dashboard"
          className="flex flex-col items-center justify-center w-14 h-14 hover:bg-muted rounded-lg transition-colors"
        >
          <User className="h-5 w-5" />
          <span className="text-xs mt-0.5">Account</span>
        </Link>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <button className="flex flex-col items-center justify-center w-14 h-14 hover:bg-muted rounded-lg transition-colors">
              <Menu className="h-5 w-5" />
              <span className="text-xs mt-0.5">More</span>
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-auto">
            <div className="space-y-3 py-4">
              <Link href="/instructors" className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded">
                Instructors
              </Link>
              <Link href="/pricing" className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded">
                Pricing
              </Link>
              <Link href="/about" className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded">
                About
              </Link>
              <Link href="/contact" className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded">
                Contact
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
