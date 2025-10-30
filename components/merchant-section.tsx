"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { supabase } from "@/lib/supabase"

export function MerchantSection() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    volume: "",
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
        .from("merchants_waitlist")
        .insert([
          {
            name: formData.name,
            email: formData.email,
            company: formData.company,
            volume: formData.volume,
          },
        ])

      if (supabaseError) {
        throw supabaseError
      }

      setSubmitted(true)
      setFormData({ name: "", email: "", company: "", volume: "" })
    } catch (err: any) {
      console.error("Error submitting form:", err)
      setError(err.message || "Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="merchants" className="bg-gradient-to-br from-[#0EA5E9]/5 to-transparent py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <h2 className="text-4xl md:text-5xl font-bold text-[#101828] mb-12 text-center">Merchants</h2>
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left: Copy */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#101828] text-balance">
              Turn your loyalty program into a growth engine.
            </h2>
            <p className="text-lg text-[#334155] leading-relaxed">
              Increase adoption, reduce churn, and keep full ownership of your customer data — without changing your
              systems.
            </p>

            {/* Stat Callout */}
            <Card className="p-6 bg-white border-2 border-[#0EA5E9]/20 rounded-2xl">
              <p className="text-[#101828] font-semibold leading-relaxed">
                Canadians belong to 14 loyalty programs on average but only use half. Don't be the forgotten one.
              </p>
              <p className="text-xs text-[#334155] mt-2">
                Source:{" "}
                <a
                  href="https://r3marketing.ca/statistiques-cles-fidelisation-canada/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0EA5E9] hover:underline"
                >
                  R3 Marketing - Statistiques clés de la fidélisation au Canada
                </a>
              </p>
            </Card>

            {/* Executive Impact */}
            <div className="space-y-4">
              <p className="font-semibold text-[#101828] text-xl">Impact leaders care about:</p>
              <ul className="space-y-3">
                <li className="text-[#101828] text-lg">
                  <span className="font-semibold">CEO</span> — loyalty translates into more predictable growth and
                  reduced margin pressure
                </li>
                <li className="text-[#101828] text-lg">
                  <span className="font-semibold">CIO</span> — reduces infrastructure bloat from constantly onboarding
                  new customers
                </li>
                <li className="text-[#101828] text-lg">
                  <span className="font-semibold">CMO</span> — higher retention improves campaign efficiency and ROMI
                </li>
              </ul>
            </div>

            {/* CTA */}
            {!showForm && !submitted && (
              <Button
                onClick={() => setShowForm(true)}
                className="bg-[#101828] hover:bg-[#334155] text-white h-12 px-8 rounded-xl"
              >
                Become a partner
              </Button>
            )}

            {/* Inline Lead Form */}
            {showForm && !submitted && (
              <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white rounded-2xl border-2 border-[#E5E7EB]">
                <Input
                  type="text"
                  placeholder="Company name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                />
                <Input
                  type="email"
                  placeholder="Work email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                />
                <Input
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                />
                <select
                  value={formData.volume}
                  onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                  required
                  className="w-full h-12 px-3 rounded-xl border border-[#E5E7EB] bg-white"
                >
                  <option value="">Monthly transaction volume</option>
                  <option value="N/A">N/A</option>
                  <option value="<10k">&lt;10,000</option>
                  <option value="10k-50k">10,000 - 50,000</option>
                  <option value="50k-100k">50,000 - 100,000</option>
                  <option value=">100k">&gt;100,000</option>
                </select>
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
                <p className="text-green-800 font-medium">Thanks! We'll reach out within 2 business days.</p>
              </div>
            )}
          </div>

          {/* Right: Visual */}
          <div className="relative">
            <Image
              src="/Unifed_merchant_chanel.png"
              alt="Merchant analytics dashboard"
              width={1200}
              height={800}
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>
        </div>

        {/* Four Benefit Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 bg-white rounded-2xl shadow-sm">
            <div className="text-3xl mb-3">📈</div>
            <h3 className="text-xl font-bold text-[#101828] mb-2">Increase retention</h3>
            <p className="text-[#334155] leading-relaxed">Frictionless earning drives repeat visits and higher LTV.</p>
          </Card>

          <Card className="p-6 bg-white rounded-2xl shadow-sm">
            <div className="text-3xl mb-3">🔒</div>
            <h3 className="text-xl font-bold text-[#101828] mb-2">Own your data</h3>
            <p className="text-[#334155] leading-relaxed">
              Privacy-first architecture; you keep control and governance.
            </p>
          </Card>

          <Card className="p-6 bg-white rounded-2xl shadow-sm">
            <div className="text-3xl mb-3">🔍</div>
            <h3 className="text-xl font-bold text-[#101828] mb-2">Better insights</h3>
            <p className="text-[#334155] leading-relaxed">Real transaction data tied to loyalty outcomes.</p>
          </Card>

          <Card className="p-6 bg-white rounded-2xl shadow-sm">
            <div className="text-3xl mb-3">⚙️</div>
            <h3 className="text-xl font-bold text-[#101828] mb-2">Seamless integration</h3>
            <p className="text-[#334155] leading-relaxed">Works with existing systems and payment flows.</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
