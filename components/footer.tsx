import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <span className="font-bold text-lg text-white">Volts AI</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transforming business through AI innovation and healthcare solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-white text-lg">Product</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/services" className="hover:text-indigo-400 transition duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/health" className="hover:text-indigo-400 transition duration-300">
                  Health Solutions
                </Link>
              </li>
              <li>
                <Link href="/customers" className="hover:text-indigo-400 transition duration-300">
                  Customers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-white text-lg">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-indigo-400 transition duration-300">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-indigo-400 transition duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition duration-300">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-white text-lg">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-indigo-400 transition duration-300">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition duration-300">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition duration-300">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          <p>&copy; 2025 Volts AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
