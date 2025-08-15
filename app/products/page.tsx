import { Suspense } from "react"
import { ProductCard } from "@/components/product-card"
import { LoadingSpinner } from "@/components/loading-spinner"

// Mock data - in a real app, this would come from an API
const allProducts = [
  {
    id: "1",
    name: "Premium Tomato Seeds",
    description: "High-yield hybrid tomato seeds perfect for greenhouse cultivation",
    price: 499,
    originalPrice: 599,
    image: "/placeholder.svg?height=300&width=300",
    category: "Seeds",
    rating: 4.8,
    reviews: 156,
    inStock: true,
    featured: true,
  },
  {
    id: "2",
    name: "Organic Fertilizer 50lb",
    description: "All-natural organic fertilizer for sustainable farming",
    price: 1299,
    originalPrice: null,
    image: "/placeholder.svg?height=300&width=300",
    category: "Fertilizers",
    rating: 4.9,
    reviews: 89,
    inStock: true,
    featured: true,
  },
  {
    id: "3",
    name: "Professional Pruning Shears",
    description: "Heavy-duty pruning shears with ergonomic grip",
    price: 2499,
    originalPrice: 2999,
    image: "/placeholder.svg?height=300&width=300",
    category: "Tools",
    rating: 4.7,
    reviews: 234,
    inStock: true,
    featured: true,
  },
  {
    id: "4",
    name: "Corn Seed Variety Pack",
    description: "Mixed variety corn seeds for diverse harvest",
    price: 899,
    originalPrice: null,
    image: "/placeholder.svg?height=300&width=300",
    category: "Seeds",
    rating: 4.6,
    reviews: 67,
    inStock: true,
    featured: true,
  },
  {
    id: "5",
    name: "Irrigation Sprinkler System",
    description: "Automated sprinkler system for efficient watering",
    price: 4999,
    originalPrice: 5999,
    image: "/placeholder.svg?height=300&width=300",
    category: "Equipment",
    rating: 4.8,
    reviews: 123,
    inStock: true,
    featured: true,
  },
  {
    id: "6",
    name: "Soil pH Test Kit",
    description: "Professional soil testing kit for optimal growing conditions",
    price: 799,
    originalPrice: null,
    image: "/placeholder.svg?height=300&width=300",
    category: "Tools",
    rating: 4.5,
    reviews: 91,
    inStock: true,
    featured: true,
  },
  {
    id: "7",
    name: "Wheat Seeds Premium",
    description: "High-quality wheat seeds for maximum yield",
    price: 999,
    originalPrice: null,
    image: "/placeholder.svg?height=300&width=300",
    category: "Seeds",
    rating: 4.7,
    reviews: 78,
    inStock: true,
    featured: false,
  },
  {
    id: "8",
    name: "Garden Hose 100ft",
    description: "Durable garden hose for all watering needs",
    price: 1999,
    originalPrice: 2499,
    image: "/placeholder.svg?height=300&width=300",
    category: "Equipment",
    rating: 4.4,
    reviews: 145,
    inStock: true,
    featured: false,
  },
]

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">All Products</h1>
        <p className="text-gray-600">Discover our complete range of premium agricultural products</p>
      </div>

      <Suspense fallback={<LoadingSpinner />}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Suspense>
    </div>
  )
}
