"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase } from "@/lib/supabase"

export function HeroSection() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    program: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
    <section id="hero" className="bg-white py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy + Form */}
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-[#101828] leading-tight text-balance">
              Getting rewarded shouldn't be overwhelming.
            </h1>
            <p className="text-lg md:text-xl text-[#334155] leading-relaxed">
              RivenFi connects all your loyalty programs to your credit or debit card — no logins, no scans, no stress.
            </p>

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

            <p className="text-sm text-[#334155]">
              For merchants →{" "}
              <a href="#merchants" className="text-[#0EA5E9] hover:underline">
                Become a partner
              </a>
            </p>
          </div>

          {/* Right: Visual */}
          <div className="relative">
            <Image
              src="/Consumer_simplicity.png"
              alt="Multiple apps vs one place—be like Jane"
              width={1200}
              height={800}
              className="w-full rounded-2xl shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
