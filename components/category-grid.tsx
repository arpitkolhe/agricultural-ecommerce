import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Sprout, Wrench, Droplets, Tractor, Wheat, Bug } from "lucide-react"

const categories = [
  {
    id: "seeds",
    name: "Seeds & Plants",
    description: "Premium seeds for all crops",
    icon: Sprout,
    image: "/placeholder.svg?height=200&width=300",
    count: "500+ products",
  },
  {
    id: "tools",
    name: "Tools & Equipment",
    description: "Professional farming tools",
    icon: Wrench,
    image: "/placeholder.svg?height=200&width=300",
    count: "200+ products",
  },
  {
    id: "fertilizers",
    name: "Fertilizers",
    description: "Organic and synthetic fertilizers",
    icon: Droplets,
    image: "/placeholder.svg?height=200&width=300",
    count: "150+ products",
  },
  {
    id: "machinery",
    name: "Machinery",
    description: "Tractors and heavy equipment",
    icon: Tractor,
    image: "/placeholder.svg?height=200&width=300",
    count: "50+ products",
  },
  {
    id: "grains",
    name: "Grains & Feed",
    description: "Animal feed and grains",
    icon: Wheat,
    image: "/placeholder.svg?height=200&width=300",
    count: "100+ products",
  },
  {
    id: "pesticides",
    name: "Pest Control",
    description: "Safe and effective pesticides",
    icon: Bug,
    image: "/placeholder.svg?height=200&width=300",
    count: "80+ products",
  },
]

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category) => {
        const IconComponent = category.icon
        return (
          <Link key={category.id} href={`/categories/${category.id}`}>
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                    <IconComponent className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-green-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-3">{category.description}</p>
                  <p className="text-sm text-green-600 font-medium">{category.count}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
