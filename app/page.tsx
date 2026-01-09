import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Play,
  Star,
  Users,
  Award,
  TrendingUp,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Palette,
  Search,
  Monitor,
  Video,
  Target,
  Lightbulb,
} from "lucide-react"
import Link from "next/link"

export default function Home() {
  const categories = [
    { name: "Graphic Design", icon: Palette, courses: 45, color: "bg-primary/10 text-primary" },
    { name: "SEO", icon: Search, courses: 32, color: "bg-accent/20 text-accent-foreground" },
    { name: "Website Design", icon: Monitor, courses: 38, color: "bg-primary/10 text-primary" },
    { name: "Video Editing", icon: Video, courses: 28, color: "bg-accent/20 text-accent-foreground" },
    { name: "Digital Marketing", icon: Target, courses: 41, color: "bg-primary/10 text-primary" },
    { name: "Creative Skills", icon: Lightbulb, courses: 35, color: "bg-accent/20 text-accent-foreground" },
  ]

  const featuredCourses = [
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
  ]

  const stats = [
    { label: "Active Students", value: "50,000+", icon: Users },
    { label: "Expert Instructors", value: "200+", icon: Award },
    { label: "Course Completion", value: "94%", icon: TrendingUp },
    { label: "Student Satisfaction", value: "4.8/5", icon: Star },
  ]

  const benefits = [
    "Learn at your own pace with lifetime access",
    "Industry-recognized certificates upon completion",
    "Direct access to instructors for questions",
    "Practical projects and real-world examples",
    "Mobile-friendly platform for learning anywhere",
    "30-day money-back guarantee",
  ]

  const testimonials = [
    {
      name: "David Thompson",
      role: "Freelance Designer",
      avatar: "/professional-man.jpg",
      content:
        "LearnHub transformed my career. The instructors are world-class, and the practical approach helped me land my dream job.",
      rating: 5,
    },
    {
      name: "Jessica Martinez",
      role: "Marketing Manager",
      avatar: "/professional-woman-diverse.png",
      content:
        "The SEO course was exactly what I needed. Comprehensive, up-to-date, and delivered in an engaging way. Highly recommended!",
      rating: 5,
    },
    {
      name: "Alex Kumar",
      role: "Video Editor",
      avatar: "/creative-professional.png",
      content:
        "Outstanding quality! The video editing courses are professionally produced and packed with valuable insights.",
      rating: 5,
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                <Sparkles className="mr-1 h-3 w-3" />
                Join 50,000+ students learning today
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
                Master Creative & Digital Skills with Expert-Led Courses
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty max-w-2xl mx-auto">
                Transform your career with professional courses in Graphic Design, SEO, Web Design, Video Editing, and
                more. Learn from industry experts and build real-world projects.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/courses">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8">
                    Explore Courses
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
                    <Play className="mr-2 h-4 w-4" />
                    How It Works
                  </Button>
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="mx-auto max-w-5xl mt-20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <Card key={stat.label} className="border-border/50 bg-card/50 backdrop-blur">
                    <CardContent className="pt-6 text-center">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <stat.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="text-2xl md:text-3xl font-bold mb-1">{stat.value}</div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore by Category</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Choose from our wide range of professional courses designed to advance your career
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link key={category.name} href={`/courses?category=${category.name.toLowerCase().replace(" ", "-")}`}>
                  <Card className="group hover:shadow-lg transition-all hover:border-primary/50 cursor-pointer h-full">
                    <CardContent className="pt-6 text-center">
                      <div
                        className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${category.color} group-hover:scale-110 transition-transform`}
                      >
                        <category.icon className="h-7 w-7" />
                      </div>
                      <h3 className="font-semibold mb-1 text-sm">{category.name}</h3>
                      <p className="text-xs text-muted-foreground">{category.courses} courses</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Courses</h2>
                <p className="text-muted-foreground">Most popular courses chosen by our students</p>
              </div>
              <Link href="/courses">
                <Button variant="outline">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course) => (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <Card className="group overflow-hidden hover:shadow-xl transition-all border-border/50">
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

        {/* Why Choose Us */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose LearnHub?</h2>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  We're committed to providing the highest quality online education experience with expert instructors,
                  practical content, and continuous support.
                </p>
                <div className="grid gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      </div>
                      <p className="text-foreground">{benefit}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link href="/about">
                    <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                      Learn More About Us
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                  <img
                    src="/online-learning-student.jpg"
                    alt="Student learning online"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-xl border max-w-xs">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex -space-x-2">
                      <Avatar className="h-10 w-10 border-2 border-background">
                        <AvatarImage src="/diverse-student-studying.png" />
                        <AvatarFallback>S1</AvatarFallback>
                      </Avatar>
                      <Avatar className="h-10 w-10 border-2 border-background">
                        <AvatarImage src="/diverse-students-studying.png" />
                        <AvatarFallback>S2</AvatarFallback>
                      </Avatar>
                      <Avatar className="h-10 w-10 border-2 border-background">
                        <AvatarImage src="/diverse-students-studying.png" />
                        <AvatarFallback>S3</AvatarFallback>
                      </Avatar>
                    </div>
                    <div>
                      <div className="font-semibold">2,500+</div>
                      <div className="text-xs text-muted-foreground">Enrolled this week</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Student Success Stories</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Hear from thousands of students who transformed their careers with LearnHub
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-border/50">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <Card className="bg-primary text-primary-foreground border-0 overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('/abstract-geometric-flow.png')] opacity-10 bg-cover bg-center" />
              <CardContent className="relative py-16 md:py-20 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                  Ready to Start Your Learning Journey?
                </h2>
                <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto text-pretty">
                  Join thousands of students already learning with LearnHub. Get instant access to all courses with our
                  flexible pricing plans.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/register">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="bg-background text-foreground hover:bg-background/90 text-base px-8"
                    >
                      Get Started Free
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/pricing">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8 bg-transparent"
                    >
                      View Pricing
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
