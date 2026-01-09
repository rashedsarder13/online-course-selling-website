import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Users, Clock, Search } from "lucide-react"
import Link from "next/link"

export default function CoursesPage() {
  const allCourses = [
    {
      id: 1,
      title: "Complete Graphic Design Masterclass",
      instructor: "Sarah Johnson",
      instructorAvatar: "/female-instructor.png",
      thumbnail: "/graphic-design-workspace.jpg",
      rating: 4.9,
      students: 12543,
      price: 89.99,
      originalPrice: 129.99,
      duration: "24 hours",
      level: "All Levels",
      category: "Graphic Design",
    },
    {
      id: 2,
      title: "SEO Fundamentals: Rank #1 on Google",
      instructor: "Michael Chen",
      instructorAvatar: "/male-instructor.png",
      thumbnail: "/seo-analytics-dashboard.png",
      rating: 4.8,
      students: 9876,
      price: 79.99,
      originalPrice: 119.99,
      duration: "18 hours",
      level: "Beginner",
      category: "SEO",
    },
    {
      id: 3,
      title: "Modern Web Design with Figma",
      instructor: "Emily Rodriguez",
      instructorAvatar: "/female-designer.png",
      thumbnail: "/web-design-figma.jpg",
      rating: 4.9,
      students: 11234,
      price: 94.99,
      originalPrice: 139.99,
      duration: "22 hours",
      level: "Intermediate",
      category: "Website Design",
    },
    {
      id: 4,
      title: "Advanced Video Editing with Premiere Pro",
      instructor: "James Wilson",
      instructorAvatar: "/video-editor-instructor.jpg",
      thumbnail: "/video-editing-premiere.jpg",
      rating: 4.9,
      students: 8432,
      price: 99.99,
      originalPrice: 149.99,
      duration: "28 hours",
      level: "Advanced",
      category: "Video Editing",
    },
    {
      id: 5,
      title: "Digital Marketing Strategy 2025",
      instructor: "Lisa Anderson",
      instructorAvatar: "/marketing-instructor.jpg",
      thumbnail: "/digital-marketing-strategy.jpg",
      rating: 4.8,
      students: 10567,
      price: 84.99,
      originalPrice: 124.99,
      duration: "20 hours",
      level: "Intermediate",
      category: "Digital Marketing",
    },
    {
      id: 6,
      title: "Adobe Illustrator CC: Complete Guide",
      instructor: "David Kim",
      instructorAvatar: "/illustrator-instructor.jpg",
      thumbnail: "/illustrator-course.jpg",
      rating: 4.9,
      students: 9234,
      price: 79.99,
      originalPrice: 119.99,
      duration: "19 hours",
      level: "Beginner",
      category: "Graphic Design",
    },
    {
      id: 7,
      title: "Content Marketing Mastery",
      instructor: "Rachel Green",
      instructorAvatar: "/content-marketing-instructor.jpg",
      thumbnail: "/content-marketing.jpg",
      rating: 4.7,
      students: 7654,
      price: 74.99,
      originalPrice: 109.99,
      duration: "16 hours",
      level: "All Levels",
      category: "Digital Marketing",
    },
    {
      id: 8,
      title: "UX/UI Design: From Concept to Prototype",
      instructor: "Alex Turner",
      instructorAvatar: "/ux-designer-instructor.jpg",
      thumbnail: "/ux-ui-design.jpg",
      rating: 4.9,
      students: 11876,
      price: 99.99,
      originalPrice: 149.99,
      duration: "26 hours",
      level: "Intermediate",
      category: "Website Design",
    },
    {
      id: 9,
      title: "Motion Graphics with After Effects",
      instructor: "Chris Martinez",
      instructorAvatar: "/motion-graphics-instructor.jpg",
      thumbnail: "/motion-graphics.jpg",
      rating: 4.8,
      students: 6543,
      price: 94.99,
      originalPrice: 139.99,
      duration: "23 hours",
      level: "Advanced",
      category: "Video Editing",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-background via-background to-muted/30 py-12 md:py-16 border-b">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Explore Our Courses</h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Discover professional courses designed to help you master new skills and advance your career
            </p>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-6 md:py-8 border-b bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col gap-2 md:gap-4">
              <div className="w-full relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search for courses..."
                  className="pl-10 h-10 md:h-11 w-full text-sm md:text-base"
                />
              </div>
              <div className="flex flex-col md:flex-row gap-2 md:gap-3 w-full">
                <Select defaultValue="all">
                  <SelectTrigger className="w-full md:w-[180px] h-10 md:h-11 text-sm">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="graphic-design">Graphic Design</SelectItem>
                    <SelectItem value="seo">SEO</SelectItem>
                    <SelectItem value="web-design">Website Design</SelectItem>
                    <SelectItem value="video-editing">Video Editing</SelectItem>
                    <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full md:w-[160px] h-10 md:h-11 text-sm">
                    <SelectValue placeholder="Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="popular">
                  <SelectTrigger className="w-full md:w-[160px] h-10 md:h-11 text-sm">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{allCourses.length}</span> courses
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allCourses.map((course) => (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <Card className="group overflow-hidden hover:shadow-xl transition-all border-border/50 h-full">
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <img
                        src={course.thumbnail || "/placeholder.svg"}
                        alt={course.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-accent text-accent-foreground">
                          {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                        </Badge>
                      </div>
                      <Badge className="absolute top-3 left-3 bg-background/90 text-foreground">{course.level}</Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="mb-3">
                        <Badge variant="outline" className="text-xs">
                          {course.category}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {course.title}
                      </h3>
                      <div className="flex items-center gap-3 mb-4">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={course.instructorAvatar || "/placeholder.svg"} alt={course.instructor} />
                          <AvatarFallback>{course.instructor[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">{course.instructor}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          <span className="font-medium text-foreground">{course.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{course.students.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                          <span className="text-2xl font-bold">${course.price}</span>
                          <span className="text-sm text-muted-foreground line-through ml-2">
                            ${course.originalPrice}
                          </span>
                        </div>
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          Enroll Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
