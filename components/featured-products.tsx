import { ProductCard } from "@/components/product-card"

// Mock data - in a real app, this would come from an API
const featuredProducts = [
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
]

export function FeaturedProducts() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
