import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Clock,
  BookOpen,
  Star,
  Users,
  PlayCircle,
  CheckCircle,
  FileText,
  Award,
  Globe,
  Download,
} from "lucide-react";
import { mockCourses, mockReviews } from "@/data/mock";
import { formatCurrency, formatDuration, getInitials } from "@/lib/utils";

interface CoursePageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return mockCourses.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const course = mockCourses.find((c) => c.slug === params.slug);
  if (!course) return { title: "Course Not Found" };

  return {
    title: course.title,
    description: course.shortDescription,
  };
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = mockCourses.find((c) => c.slug === params.slug);
  if (!course) notFound();

  const hasDiscount = course.salePrice && course.salePrice < course.price;
  const courseReviews = mockReviews.filter((r) => r.courseId === course.id);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="bg-muted/30 py-12">
          <div className="container-wide">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Course Info */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="capitalize">
                    {course.category.replace("-", " ")}
                  </Badge>
                  <Badge
                    variant={
                      course.level === "beginner"
                        ? "success"
                        : course.level === "intermediate"
                        ? "warning"
                        : "destructive"
                    }
                    className="capitalize"
                  >
                    {course.level}
                  </Badge>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
                <p className="text-lg text-muted-foreground mb-6">{course.description}</p>

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-6 text-sm mb-6">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{course.rating.toFixed(1)}</span>
                    <span className="text-muted-foreground">
                      ({course.reviewCount.toLocaleString()} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{course.enrollmentCount.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{formatDuration(course.duration)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                    <span>{course.lessonCount} lessons</span>
                  </div>
                </div>

                {/* Instructor */}
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={course.instructor.avatar} alt={course.instructor.name} />
                    <AvatarFallback>{getInitials(course.instructor.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{course.instructor.name}</p>
                    <p className="text-sm text-muted-foreground">{course.instructor.title}</p>
                  </div>
                </div>
              </div>

              {/* Purchase Card */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <Button size="lg" variant="secondary" className="gap-2">
                        <PlayCircle className="h-5 w-5" />
                        Preview Course
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-baseline gap-3 mb-4">
                      <span className="text-3xl font-bold">
                        {formatCurrency(course.salePrice || course.price)}
                      </span>
                      {hasDiscount && (
                        <>
                          <span className="text-lg text-muted-foreground line-through">
                            {formatCurrency(course.price)}
                          </span>
                          <Badge variant="destructive">
                            {Math.round(((course.price - course.salePrice!) / course.price) * 100)}%
                            OFF
                          </Badge>
                        </>
                      )}
                    </div>

                    <Button className="w-full mb-3" size="lg">
                      Enroll Now
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      Add to Wishlist
                    </Button>

                    <Separator className="my-6" />

                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-3">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{formatDuration(course.duration)} of content</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <span>{course.lessonCount} lessons</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Download className="h-4 w-4 text-muted-foreground" />
                        <span>Downloadable resources</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span>Certificate of completion</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <span>Lifetime access</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Course Content */}
        <section className="py-12">
          <div className="container-wide">
            <div className="lg:max-w-3xl">
              <Tabs defaultValue="curriculum">
                <TabsList className="w-full justify-start mb-8">
                  <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>

                <TabsContent value="curriculum">
                  <h2 className="text-2xl font-bold mb-6">Course Curriculum</h2>
                  {course.syllabus.length > 0 ? (
                    <Accordion type="multiple" className="space-y-4">
                      {course.syllabus.map((module) => (
                        <AccordionItem
                          key={module.id}
                          value={module.id}
                          className="border rounded-lg px-4"
                        >
                          <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-center justify-between w-full pr-4">
                              <span className="font-medium">{module.title}</span>
                              <span className="text-sm text-muted-foreground">
                                {module.lessons.length} lessons • {formatDuration(module.duration)}
                              </span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-2 pt-2">
                              {module.lessons.map((lesson) => (
                                <li
                                  key={lesson.id}
                                  className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-muted/50"
                                >
                                  <div className="flex items-center gap-3">
                                    <PlayCircle className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">{lesson.title}</span>
                                    {lesson.isFree && (
                                      <Badge variant="secondary" className="text-xs">
                                        Free
                                      </Badge>
                                    )}
                                  </div>
                                  <span className="text-sm text-muted-foreground">
                                    {formatDuration(lesson.duration)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  ) : (
                    <p className="text-muted-foreground">Curriculum coming soon...</p>
                  )}
                </TabsContent>

                <TabsContent value="overview">
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold mb-4">What You&apos;ll Learn</h2>
                      <ul className="grid md:grid-cols-2 gap-3">
                        {course.learningOutcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold mb-4">Requirements</h2>
                      <ul className="space-y-2">
                        {course.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-3">
                            <FileText className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="reviews">
                  <h2 className="text-2xl font-bold mb-6">Student Reviews</h2>
                  <div className="space-y-6">
                    {courseReviews.length > 0 ? (
                      courseReviews.map((review) => (
                        <Card key={review.id}>
                          <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                              <Avatar>
                                <AvatarImage src={review.user.avatar} alt={review.user.name} />
                                <AvatarFallback>{getInitials(review.user.name!)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{review.user.name}</p>
                                <div className="flex items-center gap-1">
                                  {[...Array(review.rating)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className="h-3 w-3 fill-yellow-400 text-yellow-400"
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                            <p className="text-muted-foreground">{review.comment}</p>
                          </CardContent>
                        </Card>
                      ))
                    ) : (
                      <p className="text-muted-foreground">No reviews yet.</p>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
