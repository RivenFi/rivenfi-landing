"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showUserTypeDialog, setShowUserTypeDialog] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#0EA5E9] to-[#06b6d4] rounded-lg" />
            <span className="text-xl font-bold text-[#101828]">RivenFi</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-[#334155] hover:text-[#101828] transition-colors">
              How it works
            </a>
            <a href="#consumers" className="text-[#334155] hover:text-[#101828] transition-colors">
              Consumers
            </a>
            <a href="#merchants" className="text-[#334155] hover:text-[#101828] transition-colors">
              Merchants
            </a>
            <a href="#signup" className="text-[#334155] hover:text-[#101828] transition-colors">
              Join waitlist
            </a>
            <Button
              onClick={() => setShowUserTypeDialog(true)}
              className="bg-[#0EA5E9] hover:bg-[#0284C7] text-white rounded-xl h-12 px-6"
            >
              Get started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-[#E5E7EB]">
            <a
              href="#how-it-works"
              className="block text-[#334155] hover:text-[#101828] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              How it works
            </a>
            <a
              href="#consumers"
              className="block text-[#334155] hover:text-[#101828] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Consumers
            </a>
            <a
              href="#merchants"
              className="block text-[#334155] hover:text-[#101828] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Merchants
            </a>
            <a
              href="#signup"
              className="block text-[#334155] hover:text-[#101828] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Join waitlist
            </a>
            <Button
              onClick={() => setShowUserTypeDialog(true)}
              className="w-full bg-[#0EA5E9] hover:bg-[#0284C7] text-white rounded-xl h-12"
            >
              Get started
            </Button>
          </div>
        )}

        {/* User Type Selection Dialog */}
        <Dialog open={showUserTypeDialog} onOpenChange={setShowUserTypeDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Choose your path</DialogTitle>
              <DialogDescription>Select whether you're a consumer or merchant to get started.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 mt-4">
              <Button
                onClick={() => {
                  setShowUserTypeDialog(false)
                  setMobileMenuOpen(false)
                  // Scroll to consumers section
                  const consumersSection = document.getElementById("consumers")
                  if (consumersSection) {
                    consumersSection.scrollIntoView({ behavior: "smooth", block: "start" })
                    // After scroll, trigger the form
                    setTimeout(() => {
                      const buttons = consumersSection.querySelectorAll("button")
                      buttons.forEach((btn) => {
                        if (btn.textContent?.includes("Join the waitlist")) {
                          btn.click()
                        }
                      })
                    }, 800)
                  }
                }}
                className="w-full bg-[#0EA5E9] hover:bg-[#0284C7] text-white h-14 rounded-xl text-lg"
              >
                Consumer
              </Button>
              <Button
                onClick={() => {
                  setShowUserTypeDialog(false)
                  setMobileMenuOpen(false)
                  // Scroll to merchants section
                  const merchantsSection = document.getElementById("merchants")
                  if (merchantsSection) {
                    merchantsSection.scrollIntoView({ behavior: "smooth", block: "start" })
                    // After scroll, trigger the form
                    setTimeout(() => {
                      const buttons = merchantsSection.querySelectorAll("button")
                      buttons.forEach((btn) => {
                        if (btn.textContent?.includes("Become a partner")) {
                          btn.click()
                        }
                      })
                    }, 800)
                  }
                }}
                className="w-full bg-[#101828] hover:bg-[#334155] text-white h-14 rounded-xl text-lg"
              >
                Merchant
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </nav>
  )
}
