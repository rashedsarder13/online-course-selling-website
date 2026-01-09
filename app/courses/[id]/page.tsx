import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Star,
  Users,
  Clock,
  Award,
  CheckCircle2,
  Play,
  FileText,
  Download,
  Globe,
  Smartphone,
  Infinity,
  BookOpen,
} from "lucide-react"
import Link from "next/link"

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  // Mock course data - in a real app this would come from an API/database
  const course = {
    id: params.id,
    title: "Complete Graphic Design Masterclass",
    subtitle: "Master Photoshop, Illustrator, InDesign, and More",
    instructor: {
      name: "Sarah Johnson",
      avatar: "/female-instructor.png",
      title: "Senior Graphic Designer & Educator",
      bio: "15+ years of industry experience working with Fortune 500 companies. Passionate about teaching and helping students achieve their creative goals.",
      students: 45000,
      courses: 8,
      rating: 4.9,
    },
    thumbnail: "/graphic-design-workspace.jpg",
    previewVideo: "/course-preview.mp4",
    rating: 4.9,
    ratingCount: 3421,
    students: 12543,
    price: 89.99,
    originalPrice: 129.99,
    duration: "24 hours",
    lectures: 156,
    level: "All Levels",
    category: "Graphic Design",
    language: "English",
    lastUpdated: "January 2025",
    description:
      "Transform your creative skills with this comprehensive graphic design course. Learn industry-standard tools and techniques used by professional designers worldwide. This course covers everything from fundamental design principles to advanced techniques in Adobe Creative Suite.",
    whatYouLearn: [
      "Master Adobe Photoshop, Illustrator, and InDesign from scratch",
      "Create professional logos, brand identities, and marketing materials",
      "Understand typography, color theory, and layout principles",
      "Design for both print and digital media",
      "Build a stunning portfolio to showcase your work",
      "Work on real-world projects used by actual clients",
      "Learn professional workflow and industry best practices",
      "Get feedback on your designs from an experienced instructor",
    ],
    requirements: [
      "A computer (Windows or Mac) with internet connection",
      "No prior design experience required - we start from the basics",
      "Adobe Creative Cloud subscription (free trial available)",
    ],
    curriculum: [
      {
        section: "Introduction to Graphic Design",
        lectures: 12,
        duration: "1h 45m",
        lessons: [
          { title: "Welcome to the Course", duration: "5:23", preview: true },
          { title: "What is Graphic Design?", duration: "8:45", preview: true },
          { title: "Design Principles Overview", duration: "12:30", preview: false },
          { title: "Understanding Your Tools", duration: "15:20", preview: false },
        ],
      },
      {
        section: "Mastering Adobe Photoshop",
        lectures: 28,
        duration: "4h 20m",
        lessons: [
          { title: "Photoshop Interface Tour", duration: "10:15", preview: false },
          { title: "Working with Layers", duration: "18:45", preview: false },
          { title: "Selection Tools Mastery", duration: "22:30", preview: false },
          { title: "Photo Retouching Techniques", duration: "25:15", preview: false },
        ],
      },
      {
        section: "Adobe Illustrator Fundamentals",
        lectures: 32,
        duration: "5h 15m",
        lessons: [
          { title: "Vector vs Raster Graphics", duration: "8:30", preview: false },
          { title: "Pen Tool Mastery", duration: "20:45", preview: false },
          { title: "Creating Custom Shapes", duration: "15:20", preview: false },
          { title: "Logo Design Project", duration: "35:10", preview: false },
        ],
      },
      {
        section: "Typography & Layout Design",
        lectures: 24,
        duration: "3h 30m",
        lessons: [
          { title: "Typography Basics", duration: "12:15", preview: false },
          { title: "Choosing the Right Fonts", duration: "18:40", preview: false },
          { title: "Grid Systems", duration: "16:25", preview: false },
          { title: "Magazine Layout Project", duration: "28:50", preview: false },
        ],
      },
      {
        section: "Brand Identity & Portfolio",
        lectures: 18,
        duration: "3h 10m",
        lessons: [
          { title: "Building a Brand Identity", duration: "22:15", preview: false },
          { title: "Creating Brand Guidelines", duration: "19:30", preview: false },
          { title: "Portfolio Best Practices", duration: "15:45", preview: false },
          { title: "Final Portfolio Project", duration: "42:20", preview: false },
        ],
      },
    ],
    reviews: [
      {
        name: "Michael Rodriguez",
        avatar: "/student-review-1.jpg",
        rating: 5,
        date: "2 weeks ago",
        comment:
          "Absolutely amazing course! Sarah's teaching style is clear and engaging. I went from knowing nothing about design to creating professional-quality work. The projects are practical and helped me build a portfolio that landed me my first freelance clients.",
      },
      {
        name: "Jennifer Lee",
        avatar: "/student-review-2.jpg",
        rating: 5,
        date: "1 month ago",
        comment:
          "Best investment I've made in my career. The course is well-structured, and the examples are relevant to real-world scenarios. Sarah provides excellent feedback on assignments. Highly recommended!",
      },
      {
        name: "David Thompson",
        avatar: "/student-review-3.jpg",
        rating: 5,
        date: "1 month ago",
        comment:
          "I've taken several design courses, but this one stands out. The depth of content is incredible, and the instructor clearly knows her craft. The community support is also fantastic.",
      },
    ],
    relatedCourses: [
      {
        id: 6,
        title: "Adobe Illustrator CC: Complete Guide",
        instructor: "David Kim",
        thumbnail: "/illustrator-course.jpg",
        rating: 4.9,
        students: 9234,
        price: 79.99,
      },
      {
        id: 3,
        title: "Modern Web Design with Figma",
        instructor: "Emily Rodriguez",
        thumbnail: "/web-design-figma.jpg",
        rating: 4.9,
        students: 11234,
        price: 94.99,
      },
    ],
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Course Hero */}
        <section className="bg-gradient-to-b from-muted/50 to-background py-8 md:py-12 pb-24 md:pb-12">
          <div className="container mx-auto px-4">
            <div className="lg:hidden mb-6">
              <div className="relative aspect-video overflow-hidden rounded-lg bg-muted shadow-md">
                <img
                  src={course.thumbnail || "/placeholder.svg"}
                  alt={course.title}
                  className="object-cover w-full h-full"
                />
                <Button
                  size="lg"
                  variant="secondary"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full h-14 w-14"
                >
                  <Play className="h-5 w-5 ml-1" />
                </Button>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Content */}
              <div className="lg:col-span-2">
                <div className="mb-4">
                  <Badge variant="outline" className="mb-3">
                    {course.category}
                  </Badge>
                  <h1 className="text-3xl md:text-4xl font-bold mb-3 text-balance">{course.title}</h1>
                  <p className="text-lg text-muted-foreground mb-4">{course.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm mb-6">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="font-semibold">{course.rating}</span>
                    </div>
                    <span className="text-muted-foreground">({course.ratingCount.toLocaleString()} ratings)</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{course.students.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration} on-demand video</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    <span>{course.lectures} lectures</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={course.instructor.avatar || "/placeholder.svg"} alt={course.instructor.name} />
                    <AvatarFallback>{course.instructor.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm text-muted-foreground">Created by</p>
                    <Link href={`/instructors/${course.instructor.name.toLowerCase().replace(" ", "-")}`}>
                      <p className="font-semibold hover:text-primary transition-colors">{course.instructor.name}</p>
                    </Link>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Globe className="h-4 w-4" />
                    <span>{course.language}</span>
                  </div>
                  <div>Last updated {course.lastUpdated}</div>
                </div>

                <div className="mt-8">
                  <h2 className="text-2xl font-bold mb-4">Course Curriculum</h2>
                  <p className="text-sm text-muted-foreground mb-4">
                    {course.curriculum.length} sections • {course.lectures} lectures • {course.duration} total length
                  </p>
                  <div className="space-y-2">
                    <Accordion type="single" collapsible className="w-full">
                      {course.curriculum.map((section, index) => (
                        <AccordionItem key={index} value={`section-${index}`} className="border rounded-lg px-4 mb-2">
                          <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-center justify-between w-full pr-4">
                              <div className="text-left">
                                <p className="font-semibold">{section.section}</p>
                                <p className="text-sm text-muted-foreground">
                                  {section.lectures} lectures • {section.duration}
                                </p>
                              </div>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-2 pt-2">
                              {section.lessons.map((lesson, lessonIndex) => (
                                <div
                                  key={lessonIndex}
                                  className="flex items-center justify-between py-2 px-2 hover:bg-muted/50 rounded"
                                >
                                  <div className="flex items-center gap-2">
                                    <Play className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">{lesson.title}</span>
                                    {lesson.preview && (
                                      <Badge variant="outline" className="text-xs">
                                        Preview
                                      </Badge>
                                    )}
                                  </div>
                                  <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                </div>
              </div>

              {/* Right Sidebar - Course Card - Hidden on mobile */}
              <div className="lg:col-span-1 hidden lg:block">
                <Card className="sticky top-20 border-border/50 shadow-lg">
                  <div className="relative aspect-video overflow-hidden rounded-t-lg bg-muted">
                    <img
                      src={course.thumbnail || "/placeholder.svg"}
                      alt={course.title}
                      className="object-cover w-full h-full"
                    />
                    <Button
                      size="lg"
                      variant="secondary"
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full h-16 w-16"
                    >
                      <Play className="h-6 w-6 ml-1" />
                    </Button>
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-3xl font-bold">${course.price}</span>
                        <span className="text-lg text-muted-foreground line-through">${course.originalPrice}</span>
                        <Badge className="bg-accent text-accent-foreground">
                          {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                        </Badge>
                      </div>
                      <p className="text-sm text-destructive font-medium">Limited time offer!</p>
                    </div>

                    <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mb-3">
                      Enroll Now
                    </Button>
                    <Button size="lg" variant="outline" className="w-full bg-transparent">
                      Add to Cart
                    </Button>

                    <div className="mt-6 space-y-3 text-sm">
                      <p className="font-semibold mb-3">This course includes:</p>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{course.duration} on-demand video</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span>Downloadable resources</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Download className="h-4 w-4 text-muted-foreground" />
                        <span>Course materials & files</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Infinity className="h-4 w-4 text-muted-foreground" />
                        <span>Lifetime access</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4 text-muted-foreground" />
                        <span>Access on mobile and TV</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span>Certificate of completion</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t text-center">
                      <p className="text-sm text-muted-foreground mb-2">30-Day Money-Back Guarantee</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Sticky Checkout Bar */}
        <div className="md:hidden fixed bottom-16 left-0 right-0 z-30 bg-background border-t border-border/40 p-3 space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">${course.price}</span>
            <span className="text-sm text-muted-foreground line-through">${course.originalPrice}</span>
            <Badge className="bg-accent text-accent-foreground text-xs">
              {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
            </Badge>
          </div>
          <div className="flex gap-2">
            <Button size="sm" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
              Enroll Now
            </Button>
            <Button size="sm" variant="outline" className="flex-1 bg-transparent">
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Course Content Tabs */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-8 md:grid-cols-3">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="instructor">Instructor</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold mb-4">Course Description</h2>
                      <p className="text-muted-foreground leading-relaxed">{course.description}</p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold mb-4">What You'll Learn</h2>
                      <div className="grid md:grid-cols-2 gap-3">
                        {course.whatYouLearn.map((item, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold mb-4">Requirements</h2>
                      <ul className="space-y-2">
                        {course.requirements.map((req, index) => (
                          <li key={index} className="flex items-start gap-3 text-muted-foreground">
                            <span className="text-foreground">•</span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TabsContent>

                  <TabsContent value="instructor">
                    <h2 className="text-2xl font-bold mb-6">About the Instructor</h2>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4 mb-6">
                          <Avatar className="h-24 w-24">
                            <AvatarImage
                              src={course.instructor.avatar || "/placeholder.svg"}
                              alt={course.instructor.name}
                            />
                            <AvatarFallback className="text-2xl">{course.instructor.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-1">{course.instructor.name}</h3>
                            <p className="text-muted-foreground mb-4">{course.instructor.title}</p>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <div className="flex items-center gap-1 text-muted-foreground mb-1">
                                  <Star className="h-4 w-4" />
                                  <span>Rating</span>
                                </div>
                                <p className="font-semibold">{course.instructor.rating}</p>
                              </div>
                              <div>
                                <div className="flex items-center gap-1 text-muted-foreground mb-1">
                                  <Users className="h-4 w-4" />
                                  <span>Students</span>
                                </div>
                                <p className="font-semibold">{course.instructor.students.toLocaleString()}</p>
                              </div>
                              <div>
                                <div className="flex items-center gap-1 text-muted-foreground mb-1">
                                  <BookOpen className="h-4 w-4" />
                                  <span>Courses</span>
                                </div>
                                <p className="font-semibold">{course.instructor.courses}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{course.instructor.bio}</p>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="reviews">
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold mb-6">Student Reviews</h2>
                      <div className="flex items-center gap-6 mb-8">
                        <div className="text-center">
                          <div className="text-5xl font-bold mb-2">{course.rating}</div>
                          <div className="flex items-center gap-1 mb-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">Course Rating</p>
                        </div>
                        <div className="flex-1">
                          <p className="text-muted-foreground mb-2">{course.ratingCount.toLocaleString()} ratings</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {course.reviews.map((review, index) => (
                        <Card key={index}>
                          <CardContent className="pt-6">
                            <div className="flex items-start gap-4">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.name} />
                                <AvatarFallback>{review.name[0]}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-2">
                                  <div>
                                    <p className="font-semibold">{review.name}</p>
                                    <p className="text-sm text-muted-foreground">{review.date}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1 mb-3">
                                  {Array.from({ length: review.rating }).map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                                  ))}
                                </div>
                                <p className="text-foreground leading-relaxed">{review.comment}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar - empty on desktop, shows course card on mobile */}
              <div className="lg:col-span-1 hidden lg:block" />
            </div>
          </div>
        </section>

        {/* Related Courses */}
        <section className="py-12 bg-muted/30 border-t">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">Students Also Bought</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {course.relatedCourses.map((related) => (
                <Link key={related.id} href={`/courses/${related.id}`}>
                  <Card className="group overflow-hidden hover:shadow-lg transition-all">
                    <div className="flex gap-4 p-4">
                      <div className="relative w-32 h-20 flex-shrink-0 overflow-hidden rounded bg-muted">
                        <img
                          src={related.thumbnail || "/placeholder.svg"}
                          alt={related.title}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {related.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">{related.instructor}</p>
                        <div className="flex items-center gap-3 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            <span className="font-medium">{related.rating}</span>
                          </div>
                          <span className="text-muted-foreground">({related.students.toLocaleString()})</span>
                          <span className="font-bold ml-auto">${related.price}</span>
                        </div>
                      </div>
                    </div>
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
