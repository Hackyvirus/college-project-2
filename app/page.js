import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-primary py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">NGO Portal</h1>
          <div className="space-x-2">
            <Link href="/login">
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-white text-primary hover:bg-gray-100">Register</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 bg-gradient-to-b from-primary/90 to-primary/70 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Welcome to Our NGO Portal</h2>
            <p className="text-xl max-w-2xl mx-auto mb-8">
              Join our community and help us understand your background better so we can create targeted initiatives.
            </p>
            <Link href="/register">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                Get Started
              </Button>
            </Link>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 border rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-xl">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Create an Account</h3>
                <p className="text-gray-600">Register with your email and set up your personal profile.</p>
              </div>
              <div className="text-center p-6 border rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-xl">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Complete the Questionnaire</h3>
                <p className="text-gray-600">
                  Answer questions about your personal, family, and educational background.
                </p>
              </div>
              <div className="text-center p-6 border rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-xl">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">View Insights</h3>
                <p className="text-gray-600">Access visualized data to understand community demographics and trends.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p>© {new Date().getFullYear()} NGO Portal. All rights reserved.</p>
            <div className="mt-4 md:mt-0">
              <a href="#" className="text-gray-300 hover:text-white mr-4">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

