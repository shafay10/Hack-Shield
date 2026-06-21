import Link from "next/link"

export default function SimpleHomePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-purple-600">Hack Shield</span>
            </div>
            <nav className="flex space-x-4">
              <Link href="/quick-login" className="text-gray-600 hover:text-gray-900">
                Login
              </Link>
              <Link href="/status" className="text-gray-600 hover:text-gray-900">
                Status
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
              Hack Shield
            </h1>
            <p className="mt-3 max-w-md mx-auto text-lg text-gray-500 sm:text-xl md:mt-5 md:max-w-3xl">
              Cybersecurity Training Platform
            </p>
            <div className="mt-10 flex justify-center">
              <div className="rounded-md shadow">
                <Link
                  href="/quick-login"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 md:py-4 md:text-lg md:px-10"
                >
                  Quick Login
                </Link>
              </div>
              <div className="ml-3 rounded-md shadow">
                <Link
                  href="/status"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-purple-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Check Status
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
