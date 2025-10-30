"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronDown, ChevronUp } from "lucide-react"
import { supabase } from "@/lib/supabase"

export function ConsumerSection() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    program: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [faqOpen, setFaqOpen] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setFaqOpen(faqOpen === index ? null : index)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const { error: supabaseError } = await supabase
        .from("consumers_waitlist")
        .insert([
          {
            name: formData.name,
            email: formData.email,
            program: formData.program || null,
          },
        ])

      if (supabaseError) {
        throw supabaseError
      }

      setSubmitted(true)
      setFormData({ name: "", email: "", program: "" })
    } catch (err: any) {
      console.error("Error submitting form:", err)
      setError(err.message || "Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="consumers" className="bg-white py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <h2 className="text-4xl md:text-5xl font-bold text-[#101828] mb-12 text-center">Consumers</h2>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Visual */}
          <div className="relative">
            <Image
              src="/Consumer_pic.png"
              alt="All your rewards in one simple app"
              width={1200}
              height={800}
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>

          {/* Right: Copy + CTA */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#101828] text-balance">
              All your rewards. One simple app.
            </h2>
            <p className="text-lg text-[#334155] leading-relaxed">
              Earn automatically, no apps to open, no cards to scan. RivenFi works with the loyalty programs you already
              love.
            </p>

            {/* Benefit Bullets */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0EA5E9]/10 flex items-center justify-center text-xl">
                  🧘
                </div>
                <div>
                  <div className="font-semibold text-[#101828]">Peace of mind</div>
                  <div className="text-[#334155]">Never forget to scan again.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0EA5E9]/10 flex items-center justify-center text-xl">
                  💸
                </div>
                <div>
                  <div className="font-semibold text-[#101828]">Earn more</div>
                  <div className="text-[#334155]">Maximize rewards without extra effort.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0EA5E9]/10 flex items-center justify-center text-xl">
                  ⚡
                </div>
                <div>
                  <div className="font-semibold text-[#101828]">One-tap</div>
                  <div className="text-[#334155]">Frictionless earning on every purchase.</div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            {!showForm && !submitted && (
              <Button
                onClick={() => setShowForm(true)}
                className="bg-[#0EA5E9] hover:bg-[#0284C7] text-white h-12 px-8 rounded-xl"
              >
                Join the waitlist
              </Button>
            )}

            {/* Expanded Form */}
            {showForm && !submitted && (
              <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white rounded-2xl border-2 border-[#E5E7EB]">
                <Input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                />
                <Input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                />
                <Input
                  type="text"
                  placeholder="Which loyalty program would you like to see? (optional)"
                  value={formData.program}
                  onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                  className="h-12 rounded-xl"
                />
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-red-800 text-sm">{error}</p>
                  </div>
                )}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#0EA5E9] hover:bg-[#0284C7] text-white h-12 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Submitting..." : "Submit"}
                </Button>
              </form>
            )}

            {submitted && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-green-800 font-medium">Thanks, we'll notify you soon! ✅</p>
              </div>
            )}

            {/* Micro-FAQ */}
            <div className="mt-8 space-y-3">
              <div className="border border-[#E5E7EB] rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleFaq(0)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-[#F9FAFB] transition-colors"
                >
                  <span className="font-semibold text-[#101828]">Is my card charged when I enrol?</span>
                  {faqOpen === 0 ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
                {faqOpen === 0 && (
                  <div className="px-4 pb-4 text-[#334155]">No. Your card is tokenized for rewards tracking only.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
