import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Users, BookOpen, Award } from "lucide-react"
import Link from "next/link"

export default function InstructorsPage() {
  const instructors = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Senior Graphic Designer & Educator",
      avatar: "/female-instructor.png",
      specialties: ["Graphic Design", "Branding", "Adobe Creative Suite"],
      rating: 4.9,
      students: 45000,
      courses: 8,
      bio: "15+ years of industry experience working with Fortune 500 companies. Passionate about teaching and helping students achieve their creative goals.",
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "SEO Expert & Digital Strategist",
      avatar: "/male-instructor.png",
      specialties: ["SEO", "Digital Marketing", "Analytics"],
      rating: 4.8,
      students: 38000,
      courses: 6,
      bio: "Former marketing director helping businesses and individuals master the art of search engine optimization and digital growth.",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: "UX/UI Designer & Design Systems Specialist",
      avatar: "/female-designer.png",
      specialties: ["Web Design", "UI/UX", "Figma"],
      rating: 4.9,
      students: 42000,
      courses: 7,
      bio: "Award-winning designer with expertise in creating user-centered designs for web and mobile applications.",
    },
    {
      id: 4,
      name: "James Wilson",
      title: "Professional Video Editor & Filmmaker",
      avatar: "/video-editor-instructor.jpg",
      specialties: ["Video Editing", "Motion Graphics", "Color Grading"],
      rating: 4.9,
      students: 35000,
      courses: 5,
      bio: "Emmy-nominated editor with 12 years of experience in film and television production.",
    },
    {
      id: 5,
      name: "Lisa Anderson",
      title: "Digital Marketing Strategist",
      avatar: "/marketing-instructor.jpg",
      specialties: ["Digital Marketing", "Content Strategy", "Social Media"],
      rating: 4.8,
      students: 40000,
      courses: 9,
      bio: "Marketing consultant helping brands grow their online presence through data-driven strategies.",
    },
    {
      id: 6,
      name: "David Kim",
      title: "Illustrator & Brand Identity Designer",
      avatar: "/illustrator-instructor.jpg",
      specialties: ["Illustration", "Logo Design", "Typography"],
      rating: 4.9,
      students: 33000,
      courses: 6,
      bio: "Creative director with a passion for vector illustration and creating memorable brand identities.",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-background via-background to-muted/30 py-16 md:py-20 border-b">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Expert Instructors</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Learn from industry professionals with real-world experience. Our instructors are passionate educators
              committed to your success.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-1 text-primary">200+</div>
                <p className="text-sm text-muted-foreground">Expert Instructors</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-1 text-primary">4.8</div>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-1 text-primary">500+</div>
                <p className="text-sm text-muted-foreground">Courses Available</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-1 text-primary">50K+</div>
                <p className="text-sm text-muted-foreground">Students Taught</p>
              </div>
            </div>
          </div>
        </section>

        {/* Instructors Grid */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {instructors.map((instructor) => (
                <Card key={instructor.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <Avatar className="h-20 w-20 border-2 border-border">
                        <AvatarImage src={instructor.avatar || "/placeholder.svg"} alt={instructor.name} />
                        <AvatarFallback className="text-xl">{instructor.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-semibold mb-1">{instructor.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{instructor.title}</p>
                        <div className="flex items-center gap-3 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                            <span className="font-medium">{instructor.rating}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>{(instructor.students / 1000).toFixed(0)}K</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <BookOpen className="h-4 w-4" />
                            <span>{instructor.courses}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{instructor.bio}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {instructor.specialties.map((specialty, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>

                    <Link href={`/instructors/${instructor.id}`}>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Profile
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Become an Instructor CTA */}
        <section className="py-16 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <Card className="bg-primary text-primary-foreground border-0 overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('/abstract-geometric-flow.png')] opacity-10 bg-cover bg-center" />
              <CardContent className="relative py-16 md:py-20 text-center">
                <Award className="h-16 w-16 mx-auto mb-6 opacity-90" />
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Become an Instructor</h2>
                <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
                  Share your expertise with thousands of students around the world. Join our community of expert
                  instructors.
                </p>
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-background text-foreground hover:bg-background/90 text-base px-8"
                >
                  Apply to Teach
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
