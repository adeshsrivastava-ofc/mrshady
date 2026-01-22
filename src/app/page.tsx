import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, Users, Star, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CourseCard } from "@/components/course/course-card";
import { mockCourseCards, mockTestimonials, mockStats, mockInstructor } from "@/data/mock";
import { PRICING_PLANS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

export default function HomePage() {
  const featuredCourses = mockCourseCards.filter((_, i) => i < 3);

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-purple-500/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl" />
          
          <div className="container-wide relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              {/* Badge */}
              <Badge variant="secondary" className="mb-6 px-4 py-1.5">
                <span className="mr-2">🚀</span>
                Start 2025 Strong — Lifetime Access Available
              </Badge>

              {/* Heading */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                Master Programming with{" "}
                <span className="gradient-text">Premium Courses</span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Build real software engineering skills with structured, high-quality courses. 
                Learn from industry experts and join thousands of successful developers.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="xl" variant="gradient" asChild>
                  <Link href="/courses">
                    Browse Courses
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="xl" variant="outline" asChild>
                  <Link href="#preview">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Preview
                  </Link>
                </Button>
              </div>

              {/* Social Proof */}
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <Avatar key={i} className="h-8 w-8 border-2 border-background">
                        <AvatarImage src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} />
                        <AvatarFallback>U{i}</AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                  <span>50,000+ students enrolled</span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-1">4.9/5 average rating</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 border-y bg-muted/30">
          <div className="container-wide">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {mockStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="py-20 md:py-28">
          <div className="container-wide">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">Featured Courses</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Start Learning Today
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Hand-picked courses to help you master the most in-demand skills in tech.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>

            <div className="text-center mt-10">
              <Button variant="outline" size="lg" asChild>
                <Link href="/courses">
                  View All Courses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* About Instructor */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="secondary" className="mb-4">Meet Your Instructor</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Hello, I&apos;m {mockInstructor.name}
                </h2>
                <p className="text-muted-foreground mb-6 text-lg">
                  {mockInstructor.bio}
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "20+ years in software engineering",
                    "Taught 50,000+ students worldwide",
                    "Industry experience at top companies",
                    "Practical, project-based teaching",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild>
                  <Link href="/about">Learn More About Me</Link>
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-square relative rounded-2xl overflow-hidden">
                  <Image
                    src={mockInstructor.avatar}
                    alt={mockInstructor.name}
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Floating stats cards */}
                <Card className="absolute -bottom-6 -left-6 p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold">50K+</div>
                      <div className="text-sm text-muted-foreground">Students</div>
                    </div>
                  </div>
                </Card>
                <Card className="absolute -top-6 -right-6 p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-yellow-500/10 flex items-center justify-center">
                      <Star className="h-6 w-6 text-yellow-500" />
                    </div>
                    <div>
                      <div className="font-bold">4.9</div>
                      <div className="text-sm text-muted-foreground">Rating</div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 md:py-28">
          <div className="container-wide">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">Testimonials</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What Students Say
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Join thousands of satisfied learners who have transformed their careers.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {mockTestimonials.map((testimonial) => (
                <Card key={testimonial.id} className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container-wide">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">Pricing</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Invest in Your Future
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose the plan that works best for you. All plans include access to our community.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {PRICING_PLANS.map((plan) => (
                <Card
                  key={plan.id}
                  className={`p-6 relative ${
                    "featured" in plan && plan.featured
                      ? "border-primary shadow-lg scale-105"
                      : ""
                  }`}
                >
                  {"featured" in plan && plan.featured && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                      Most Popular
                    </Badge>
                  )}
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{formatCurrency(plan.price)}</span>
                    <span className="text-muted-foreground">/{plan.interval}</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={"featured" in plan && plan.featured ? "default" : "outline"}
                    asChild
                  >
                    <Link href="/pricing">Get Started</Link>
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28">
          <div className="container-wide">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 via-background to-purple-500/10 border-0">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Start Learning?
                </h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  Join over 50,000 students and start building your future today.
                  No credit card required to get started.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button size="xl" variant="gradient" asChild>
                    <Link href="/auth/register">
                      Create Free Account
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="xl" variant="outline" asChild>
                    <Link href="/courses">Explore Courses</Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
