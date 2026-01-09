import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  MoreVertical,
  Plus,
  Search,
  Settings,
  BarChart3,
  FileText,
} from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function AdminPage() {
  const stats = [
    { label: "Total Revenue", value: "$124,350", change: "+12.5%", icon: DollarSign, trend: "up" },
    { label: "Active Students", value: "12,543", change: "+8.2%", icon: Users, trend: "up" },
    { label: "Total Courses", value: "456", change: "+5", icon: BookOpen, trend: "up" },
    { label: "Completion Rate", value: "94%", change: "+2.1%", icon: TrendingUp, trend: "up" },
  ]

  const recentEnrollments = [
    {
      student: "John Smith",
      course: "Complete Graphic Design",
      date: "2 hours ago",
      amount: "$89.99",
      avatar: "/student-avatar.jpg",
    },
    {
      student: "Emma Wilson",
      course: "SEO Fundamentals",
      date: "5 hours ago",
      amount: "$79.99",
      avatar: "/student-avatar-2.jpg",
    },
    {
      student: "Michael Brown",
      course: "Web Design with Figma",
      date: "1 day ago",
      amount: "$94.99",
      avatar: "/professional-man.jpg",
    },
  ]

  const topCourses = [
    { title: "Complete Graphic Design Masterclass", enrollments: 12543, revenue: "$1.1M", rating: 4.9 },
    { title: "SEO Fundamentals", enrollments: 9876, revenue: "$790K", rating: 4.8 },
    { title: "Modern Web Design with Figma", enrollments: 11234, revenue: "$1.0M", rating: 4.9 },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                  <BookOpen className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-semibold">LearnHub Admin</span>
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Settings className="h-4 w-4" />
                Settings
              </Button>
              <Avatar className="h-9 w-9">
                <AvatarImage src="/admin-avatar.jpg" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 border-r bg-background">
          <nav className="p-4 space-y-2">
            <Link href="/admin">
              <Button variant="secondary" className="w-full justify-start gap-2">
                <BarChart3 className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/admin/courses">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <BookOpen className="h-4 w-4" />
                Courses
              </Button>
            </Link>
            <Link href="/admin/users">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Users className="h-4 w-4" />
                Users
              </Button>
            </Link>
            <Link href="/admin/orders">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <DollarSign className="h-4 w-4" />
                Orders
              </Button>
            </Link>
            <Link href="/admin/analytics">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <TrendingUp className="h-4 w-4" />
                Analytics
              </Button>
            </Link>
            <Link href="/admin/reports">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <FileText className="h-4 w-4" />
                Reports
              </Button>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
              </div>
              <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="h-4 w-4" />
                New Course
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <stat.icon className="h-5 w-5 text-primary" />
                      </div>
                      <Badge
                        variant={stat.trend === "up" ? "default" : "destructive"}
                        className="bg-primary/10 text-primary border-0"
                      >
                        {stat.change}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Content Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="students">Students</TabsTrigger>
                <TabsTrigger value="revenue">Revenue</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Recent Enrollments */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>Recent Enrollments</CardTitle>
                          <CardDescription>Latest student registrations</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm">
                          View All
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentEnrollments.map((enrollment, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarImage src={enrollment.avatar || "/placeholder.svg"} />
                                <AvatarFallback>{enrollment.student[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-sm">{enrollment.student}</p>
                                <p className="text-xs text-muted-foreground">{enrollment.course}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-sm">{enrollment.amount}</p>
                              <p className="text-xs text-muted-foreground">{enrollment.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Top Performing Courses */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>Top Performing Courses</CardTitle>
                          <CardDescription>Highest revenue generators</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm">
                          View All
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {topCourses.map((course, index) => (
                          <div
                            key={index}
                            className="flex items-start justify-between pb-4 border-b last:border-0 last:pb-0"
                          >
                            <div className="flex-1">
                              <p className="font-medium text-sm mb-1">{course.title}</p>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span>{course.enrollments.toLocaleString()} students</span>
                                <span>★ {course.rating}</span>
                              </div>
                            </div>
                            <p className="font-semibold text-primary">{course.revenue}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="courses">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Course Management</CardTitle>
                        <CardDescription>Manage all courses on the platform</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input placeholder="Search courses..." className="pl-10 w-64" />
                        </div>
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Course
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topCourses.map((course, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex-1">
                            <h3 className="font-semibold mb-2">{course.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>{course.enrollments.toLocaleString()} students</span>
                              <span>★ {course.rating}</span>
                              <span>{course.revenue} revenue</span>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Edit Course</DropdownMenuItem>
                              <DropdownMenuItem>View Analytics</DropdownMenuItem>
                              <DropdownMenuItem>Manage Content</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">Delete Course</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="students">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Student Management</CardTitle>
                        <CardDescription>View and manage all students</CardDescription>
                      </div>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search students..." className="pl-10 w-64" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentEnrollments.map((enrollment, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={enrollment.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{enrollment.student[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">{enrollment.student}</p>
                              <p className="text-sm text-muted-foreground">Joined {enrollment.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">Active</Badge>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>View Profile</DropdownMenuItem>
                                <DropdownMenuItem>View Courses</DropdownMenuItem>
                                <DropdownMenuItem>Send Message</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">Suspend Account</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="revenue">
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Overview</CardTitle>
                    <CardDescription>Track your earnings and transactions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid md:grid-cols-3 gap-4">
                        <Card>
                          <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground mb-1">This Month</p>
                            <p className="text-2xl font-bold">$42,350</p>
                            <p className="text-xs text-primary mt-1">+15.3% from last month</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground mb-1">Last Month</p>
                            <p className="text-2xl font-bold">$36,720</p>
                            <p className="text-xs text-muted-foreground mt-1">Previous period</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                            <p className="text-2xl font-bold">$124,350</p>
                            <p className="text-xs text-muted-foreground mt-1">All time</p>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="border rounded-lg p-6 bg-muted/50">
                        <p className="text-center text-muted-foreground">Revenue chart would be displayed here</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
