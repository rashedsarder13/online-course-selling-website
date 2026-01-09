import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Clock, Award, TrendingUp, BookOpen, Settings } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const enrolledCourses = [
    {
      id: 1,
      title: "Complete Graphic Design Masterclass",
      instructor: "Sarah Johnson",
      thumbnail: "/graphic-design-workspace.jpg",
      progress: 45,
      lastWatched: "Introduction to Color Theory",
      totalLessons: 156,
      completedLessons: 70,
      timeRemaining: "12h 30m",
    },
    {
      id: 2,
      title: "SEO Fundamentals: Rank #1 on Google",
      instructor: "Michael Chen",
      thumbnail: "/seo-analytics-dashboard.png",
      progress: 68,
      lastWatched: "Advanced Keyword Research",
      totalLessons: 98,
      completedLessons: 67,
      timeRemaining: "5h 45m",
    },
    {
      id: 3,
      title: "Modern Web Design with Figma",
      instructor: "Emily Rodriguez",
      thumbnail: "/web-design-figma.jpg",
      progress: 22,
      lastWatched: "Creating Design Systems",
      totalLessons: 124,
      completedLessons: 27,
      timeRemaining: "18h 15m",
    },
  ]

  const certificates = [
    {
      id: 1,
      courseName: "Digital Marketing Strategy",
      completionDate: "December 2024",
      instructor: "Lisa Anderson",
      certificateUrl: "/certificates/digital-marketing",
    },
    {
      id: 2,
      courseName: "Adobe Illustrator Complete Guide",
      completionDate: "November 2024",
      instructor: "David Kim",
      certificateUrl: "/certificates/illustrator",
    },
  ]

  const stats = [
    { label: "Courses Enrolled", value: "3", icon: BookOpen },
    { label: "Hours Learned", value: "47", icon: Clock },
    { label: "Certificates", value: "2", icon: Award },
    { label: "Current Streak", value: "12 days", icon: TrendingUp },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        {/* Dashboard Header */}
        <section className="bg-gradient-to-b from-background to-muted/30 border-b py-8">
          <div className="container mx-auto px-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20 border-2 border-border">
                  <AvatarImage src="/student-avatar.jpg" alt="John Doe" />
                  <AvatarFallback className="text-2xl">JD</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold mb-1">Welcome back, John!</h1>
                  <p className="text-muted-foreground">Continue your learning journey</p>
                </div>
              </div>
              <Link href="/dashboard/settings">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Settings className="h-4 w-4" />
                  Settings
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <stat.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Dashboard Content */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="courses" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="courses">My Courses</TabsTrigger>
                <TabsTrigger value="certificates">Certificates</TabsTrigger>
                <TabsTrigger value="settings">Account Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="courses" className="space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold">Continue Learning</h2>
                  <Link href="/courses">
                    <Button variant="outline" className="bg-transparent">
                      Browse More Courses
                    </Button>
                  </Link>
                </div>

                <div className="grid gap-6">
                  {enrolledCourses.map((course) => (
                    <Card key={course.id} className="overflow-hidden">
                      <div className="flex flex-col md:flex-row gap-0 md:gap-6">
                        <div className="relative w-full md:w-64 aspect-video md:aspect-auto flex-shrink-0 overflow-hidden bg-muted">
                          <img
                            src={course.thumbnail || "/placeholder.svg"}
                            alt={course.title}
                            className="object-cover w-full h-full"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <Link href={`/learn/${course.id}`}>
                              <Button size="lg" className="rounded-full bg-primary text-primary-foreground">
                                <Play className="h-5 w-5 mr-2" />
                                Continue
                              </Button>
                            </Link>
                          </div>
                        </div>

                        <div className="flex-1 p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <Link href={`/courses/${course.id}`}>
                                <h3 className="text-xl font-semibold mb-2 hover:text-primary transition-colors">
                                  {course.title}
                                </h3>
                              </Link>
                              <p className="text-sm text-muted-foreground mb-4">By {course.instructor}</p>
                            </div>
                            <Badge variant="outline" className="ml-4">
                              {course.progress}% Complete
                            </Badge>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-muted-foreground">
                                  {course.completedLessons} of {course.totalLessons} lessons
                                </span>
                                <span className="text-muted-foreground">{course.timeRemaining} remaining</span>
                              </div>
                              <Progress value={course.progress} className="h-2" />
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>Last watched: {course.lastWatched}</span>
                              </div>
                              <Link href={`/learn/${course.id}`}>
                                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                                  Continue Learning
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="certificates" className="space-y-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">Your Certificates</h2>
                  <p className="text-muted-foreground">Download and share your achievements</p>
                </div>

                {certificates.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-6">
                    {certificates.map((cert) => (
                      <Card key={cert.id} className="overflow-hidden">
                        <div className="relative aspect-[4/3] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center border-b">
                          <div className="text-center p-8">
                            <Award className="h-16 w-16 mx-auto mb-4 text-primary" />
                            <h3 className="text-xl font-bold mb-2">{cert.courseName}</h3>
                            <p className="text-sm text-muted-foreground">Completed {cert.completionDate}</p>
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Instructor</p>
                              <p className="font-medium">{cert.instructor}</p>
                            </div>
                            <div className="flex gap-2">
                              <Link href={cert.certificateUrl}>
                                <Button variant="outline" size="sm" className="bg-transparent">
                                  View
                                </Button>
                              </Link>
                              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                                Download
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <Award className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-semibold mb-2">No certificates yet</h3>
                      <p className="text-muted-foreground mb-4">Complete a course to earn your first certificate</p>
                      <Link href="/courses">
                        <Button>Browse Courses</Button>
                      </Link>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="settings">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                    <CardDescription>Manage your profile and preferences</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-medium mb-3">Profile Information</h3>
                        <div className="grid gap-4">
                          <div className="grid gap-2">
                            <label className="text-sm text-muted-foreground">Full Name</label>
                            <p className="text-sm font-medium">John Doe</p>
                          </div>
                          <div className="grid gap-2">
                            <label className="text-sm text-muted-foreground">Email</label>
                            <p className="text-sm font-medium">john.doe@example.com</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t">
                        <Link href="/dashboard/settings">
                          <Button variant="outline" className="bg-transparent">
                            Edit Profile
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
