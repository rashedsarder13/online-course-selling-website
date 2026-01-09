import { CardHeader } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Play,
  CheckCircle2,
  Lock,
  Download,
  FileText,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react"
import Link from "next/link"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function LearnPage({ params }: { params: { id: string } }) {
  const course = {
    id: params.id,
    title: "Complete Graphic Design Masterclass",
    instructor: "Sarah Johnson",
    progress: 45,
  }

  const curriculum = [
    {
      section: "Introduction to Graphic Design",
      lectures: 12,
      duration: "1h 45m",
      lessons: [
        { id: 1, title: "Welcome to the Course", duration: "5:23", completed: true, locked: false },
        { id: 2, title: "What is Graphic Design?", duration: "8:45", completed: true, locked: false },
        {
          id: 3,
          title: "Design Principles Overview",
          duration: "12:30",
          completed: false,
          locked: false,
          current: true,
        },
        { id: 4, title: "Understanding Your Tools", duration: "15:20", completed: false, locked: false },
      ],
    },
    {
      section: "Mastering Adobe Photoshop",
      lectures: 28,
      duration: "4h 20m",
      lessons: [
        { id: 5, title: "Photoshop Interface Tour", duration: "10:15", completed: false, locked: false },
        { id: 6, title: "Working with Layers", duration: "18:45", completed: false, locked: false },
        { id: 7, title: "Selection Tools Mastery", duration: "22:30", completed: false, locked: true },
        { id: 8, title: "Photo Retouching Techniques", duration: "25:15", completed: false, locked: true },
      ],
    },
  ]

  const resources = [
    { name: "Course Materials.zip", size: "45 MB", type: "ZIP" },
    { name: "Design Templates.psd", size: "12 MB", type: "PSD" },
    { name: "Color Palettes.ase", size: "2 MB", type: "ASE" },
  ]

  const SidebarContent = () => (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold mb-2">{course.title}</h2>
        <div className="space-y-2">
          <Progress value={course.progress} className="h-2" />
          <p className="text-xs text-muted-foreground">{course.progress}% complete</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <Accordion type="single" collapsible defaultValue="section-0" className="w-full">
          {curriculum.map((section, index) => (
            <AccordionItem key={index} value={`section-${index}`} className="border-b">
              <AccordionTrigger className="px-4 hover:no-underline hover:bg-muted/50">
                <div className="text-left">
                  <p className="font-medium text-sm">{section.section}</p>
                  <p className="text-xs text-muted-foreground">
                    {section.lectures} lectures • {section.duration}
                  </p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <div className="space-y-0">
                  {section.lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left ${
                        lesson.current ? "bg-primary/10 border-l-2 border-primary" : ""
                      }`}
                      disabled={lesson.locked}
                    >
                      <div className="flex-shrink-0">
                        {lesson.completed ? (
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        ) : lesson.locked ? (
                          <Lock className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Play className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium line-clamp-2 ${lesson.locked ? "text-muted-foreground" : ""}`}
                        >
                          {lesson.title}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground flex-shrink-0">{lesson.duration}</span>
                    </button>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-80 border-r bg-background overflow-y-auto">
          <SidebarContent />
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {/* Video Player Section */}
          <div className="bg-black aspect-video flex items-center justify-center relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <Play className="h-16 w-16 mx-auto mb-4 opacity-75" />
                <p className="text-sm opacity-75">Video Player</p>
              </div>
            </div>

            {/* Mobile Sidebar Toggle */}
            <Sheet>
              <SheetTrigger asChild>
                <Button size="icon" variant="secondary" className="absolute top-4 left-4 lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <SidebarContent />
              </SheetContent>
            </Sheet>

            {/* Navigation Controls */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <Button size="sm" variant="secondary">
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <Button size="sm" variant="secondary">
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>

          {/* Course Content */}
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="mb-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  My Courses
                </Link>
                <span>/</span>
                <span>{course.title}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">Design Principles Overview</h1>
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/female-instructor.png" alt={course.instructor} />
                  <AvatarFallback>{course.instructor[0]}</AvatarFallback>
                </Avatar>
                <span className="text-sm text-muted-foreground">{course.instructor}</span>
              </div>
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="resources">Resources</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
                <TabsTrigger value="qa">Q&A</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader className="pb-3">
                    <h3 className="font-semibold">About this lesson</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      In this comprehensive lesson, you'll learn the fundamental principles that form the foundation of
                      great design. We'll cover balance, contrast, emphasis, movement, pattern, rhythm, and unity. By
                      the end of this lesson, you'll be able to identify these principles in professional designs and
                      apply them to your own work.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <h3 className="font-semibold">Key takeaways</h3>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>Understand the 7 core principles of design</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>Learn how to create visual hierarchy</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>Apply principles to real-world design projects</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="resources">
                <Card>
                  <CardHeader>
                    <h3 className="font-semibold">Downloadable Resources</h3>
                    <p className="text-sm text-muted-foreground">Files and materials for this lesson</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {resources.map((resource, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded bg-primary/10">
                              <FileText className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{resource.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {resource.type} • {resource.size}
                              </p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" className="bg-transparent">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notes">
                <Card>
                  <CardHeader>
                    <h3 className="font-semibold">Your Notes</h3>
                    <p className="text-sm text-muted-foreground">Take notes while you learn</p>
                  </CardHeader>
                  <CardContent>
                    <textarea
                      className="w-full min-h-[200px] p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Start typing your notes here..."
                    />
                    <div className="mt-4">
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Save Notes</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="qa">
                <Card>
                  <CardHeader>
                    <h3 className="font-semibold">Questions & Answers</h3>
                    <p className="text-sm text-muted-foreground">Ask questions or browse existing answers</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <div className="flex items-start gap-3 mb-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/student-avatar-2.jpg" />
                            <AvatarFallback>SK</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium text-sm">Sarah Kim</p>
                              <Badge variant="outline" className="text-xs">
                                2 days ago
                              </Badge>
                            </div>
                            <p className="text-sm text-foreground">
                              Could you explain more about the difference between balance and symmetry in design?
                            </p>
                          </div>
                        </div>
                        <div className="ml-11 pl-4 border-l-2">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-7 w-7">
                              <AvatarImage src="/female-instructor.png" />
                              <AvatarFallback>SJ</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <p className="font-medium text-sm">Sarah Johnson</p>
                                <Badge className="text-xs bg-primary/10 text-primary">Instructor</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Great question! Balance is about visual weight distribution, while symmetry is a
                                specific type of balance...
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <Button variant="outline" className="w-full bg-transparent">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Ask a Question
                      </Button>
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
