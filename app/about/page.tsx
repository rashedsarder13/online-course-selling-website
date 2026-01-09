import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, Award, TrendingUp, Target, CheckCircle2, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const stats = [
    { label: "Active Students", value: "50,000+", icon: Users },
    { label: "Expert Instructors", value: "200+", icon: Award },
    { label: "Course Completion", value: "94%", icon: TrendingUp },
    { label: "Success Rate", value: "4.8/5", icon: Target },
  ]

  const values = [
    {
      title: "Quality Education",
      description: "We're committed to providing the highest quality courses from industry experts.",
    },
    {
      title: "Student Success",
      description: "Your success is our priority. We provide support every step of your learning journey.",
    },
    {
      title: "Innovation",
      description: "We continuously update our platform and content to stay ahead of industry trends.",
    },
    {
      title: "Community",
      description: "Join a vibrant community of learners and professionals sharing knowledge and experiences.",
    },
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      avatar: "/team-member-1.jpg",
      bio: "Former design director with 15+ years of experience in education technology.",
    },
    {
      name: "Michael Chen",
      role: "Head of Content",
      avatar: "/team-member-2.jpg",
      bio: "SEO expert and digital marketing strategist helping thousands of students succeed.",
    },
    {
      name: "Emily Rodriguez",
      role: "Lead Instructor",
      avatar: "/team-member-3.jpg",
      bio: "Award-winning designer specializing in UI/UX and brand identity.",
    },
    {
      name: "David Kim",
      role: "Director of Engineering",
      avatar: "/team-member-4.jpg",
      bio: "Tech innovator building cutting-edge learning platforms for the modern student.",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-background via-background to-muted/30 py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">About LearnHub</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance max-w-3xl mx-auto">
              Empowering Learners Worldwide to Achieve Their Goals
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
              We believe that quality education should be accessible to everyone. Our mission is to provide world-class
              learning experiences that transform careers and lives.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 border-y bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    LearnHub was founded in 2020 with a simple yet powerful vision: to make professional education
                    accessible to everyone, regardless of their location or background.
                  </p>
                  <p>
                    What started as a small team of passionate educators has grown into a thriving platform serving over
                    50,000 students worldwide. Our instructors are industry professionals who bring real-world
                    experience and expertise to every course.
                  </p>
                  <p>
                    Today, we're proud to offer hundreds of courses across multiple disciplines, helping students
                    advance their careers, start new businesses, and achieve their creative goals.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                  <img src="/team-collaboration.jpg" alt="Team collaboration" className="object-cover w-full h-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                These core principles guide everything we do at LearnHub
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {values.map((value, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <CheckCircle2 className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                The passionate people behind LearnHub who make it all possible
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <Avatar className="h-24 w-24 mx-auto mb-4">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                      <AvatarFallback className="text-2xl">{member.name[0]}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                    <p className="text-sm text-primary mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <Card className="bg-primary text-primary-foreground border-0 overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('/abstract-geometric-flow.png')] opacity-10 bg-cover bg-center" />
              <CardContent className="relative py-16 md:py-20 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Start Learning?</h2>
                <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
                  Join thousands of students already advancing their careers with LearnHub
                </p>
                <Link href="/courses">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="bg-background text-foreground hover:bg-background/90 text-base px-8"
                  >
                    Explore Courses
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
