import Image from "next/image"
import { Card } from "@/components/ui/card"

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#F9FAFB] py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#101828] mb-6 text-balance">How it works</h2>
        </div>

        {/* Three Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <Card className="p-6 bg-white rounded-2xl shadow-sm">
            <div className="space-y-4">
              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#F9FAFB]">
                <Image
                  src="/Enrol_Card.png"
                  alt="Enrol your card"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <h3 className="text-2xl font-bold text-[#101828]">Enrol your card</h3>
              <p className="text-[#334155] leading-relaxed">
                Link your Credit or Debit card— your card will never be charged.
              </p>
            </div>
          </Card>

          {/* Card 2 */}
          <Card className="p-6 bg-white rounded-2xl shadow-sm">
            <div className="space-y-4">
              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#F9FAFB]">
                <Image
                  src="/Select_loyalty.png"
                  alt="Select your loyalty programs"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <h3 className="text-2xl font-bold text-[#101828]">Select your loyalty programs</h3>
              <p className="text-[#334155] leading-relaxed">
                Select your the loyalty program you belong, or want to belong to.
              </p>
            </div>
          </Card>

          {/* Card 3 */}
          <Card className="p-6 bg-white rounded-2xl shadow-sm">
            <div className="space-y-4">
              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#F9FAFB]">
                <Image
                  src="/Pay_how_you_do.png"
                  alt="Pay and automatically collect"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-[#101828]">Pay and automatically collect</h3>
              <p className="text-[#334155] leading-relaxed">
                Tap your card as usual. We track and credit points automatically.
              </p>
            </div>
          </Card>
        </div>

        {/* Optional small line below */}
        <div className="mt-12 text-center">
          <p className="text-[#334155] mb-4">Track your points in one place.</p>
          <div className="max-w-md mx-auto">
            <Image
              src="/Unifed_merchant_chanel.png"
              alt="Unified points tracking"
              width={800}
              height={600}
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
