export function Footer() {
  return (
    <footer id="signup" className="bg-[#101828] text-white py-12">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
          {/* Left: Logo + Copyright */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#0EA5E9] to-[#06b6d4] rounded-lg" />
              <span className="text-xl font-bold">RivenFi</span>
            </div>
            <p className="text-sm text-white/70">© 2025 RivenFi. All rights reserved.</p>
          </div>

          {/* Right: Links */}
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#how-it-works" className="text-white/70 hover:text-white transition-colors">
              How it works
            </a>
            <a href="#consumers" className="text-white/70 hover:text-white transition-colors">
              Consumers
            </a>
            <a href="#merchants" className="text-white/70 hover:text-white transition-colors">
              Merchants
            </a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>

        {/* Sub-row */}
        <div className="border-t border-white/10 pt-6">
          <p className="text-xs text-white/50 text-center">Bank-grade tokenization. Your data, protected.</p>
        </div>
      </div>
    </footer>
  )
}
