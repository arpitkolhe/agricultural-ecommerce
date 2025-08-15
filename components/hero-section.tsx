import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Shield, Truck } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-green-600 to-green-800 text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Premium Agricultural Products for Modern Farmers</h1>
            <p className="text-xl mb-8 text-green-100">
              Discover high-quality seeds, fertilizers, tools, and equipment to maximize your harvest. Trusted by
              farmers worldwide for over 25 years.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button asChild size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                <Link href="/products">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-green-600 bg-transparent"
              >
                <Link href="/categories">Browse Categories</Link>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-green-300" />
                <div>
                  <h3 className="font-semibold">Quality Guaranteed</h3>
                  <p className="text-sm text-green-100">Premium products only</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Truck className="h-8 w-8 text-green-300" />
                <div>
                  <h3 className="font-semibold">Fast Delivery</h3>
                  <p className="text-sm text-green-100">Free shipping over ₹2000</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Leaf className="h-8 w-8 text-green-300" />
                <div>
                  <h3 className="font-semibold">Eco-Friendly</h3>
                  <p className="text-sm text-green-100">Sustainable farming</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/placeholder.svg?height=600&width=800"
              alt="Modern agricultural farming"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
