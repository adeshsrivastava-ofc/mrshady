import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  BookOpen,
  Award,
  Star,
  Code,
  Briefcase,
  GraduationCap,
  Heart,
  Github,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
import { mockInstructor } from "@/data/mock";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Adesh Srivastava and the Mr Shady platform",
};

const timeline = [
  {
    year: "2016",
    title: "Started Engineering",
    description: "Began my journey in Computer Science Engineering at RGPV University.",
  },
  {
    year: "2020",
    title: "Graduated with Honors",
    description: "Completed B.E. with 1st Rank and 9.6 SGPA. Joined Infosys as Technology Analyst.",
  },
  {
    year: "2021",
    title: "Enterprise Projects",
    description: "Led end-to-end automation across 15+ enterprise projects for CVS Healthcare.",
  },
  {
    year: "2023",
    title: "Teaching Journey",
    description: "Started creating courses to share my knowledge and help others learn programming.",
  },
  {
    year: "2024",
    title: "Mr Shady Platform",
    description: "Launched Mr Shady to provide premium, structured programming education.",
  },
];

const values = [
  {
    icon: Code,
    title: "Clean Code",
    description: "I believe in writing maintainable, readable code that stands the test of time.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description: "Technology evolves fast. I'm always learning and sharing new knowledge.",
  },
  {
    icon: Heart,
    title: "Student Success",
    description: "Your success is my success. I'm committed to helping you achieve your goals.",
  },
  {
    icon: Briefcase,
    title: "Real-World Focus",
    description: "Every course focuses on practical skills you can use in real jobs immediately.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        {/* Hero Section */}
        <section className="mb-20">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="secondary" className="mb-4">About Me</Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-6">
                  Hi, I&apos;m Adesh Srivastava
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  Senior Software Developer with 3+ years of experience in Full-Stack Development, 
                  Big Data, and Automation. I&apos;m passionate about teaching and helping developers 
                  build real-world skills that matter.
                </p>
                <p className="text-muted-foreground mb-8">
                  I&apos;ve worked on enterprise projects at Infosys, delivering solutions for 
                  CVS Healthcare across 22+ US states. My expertise spans Java, Spring Boot, 
                  React, AWS, and modern DevOps practices.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button asChild>
                    <Link href="/courses">Browse My Courses</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/contact">Get in Touch</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={mockInstructor.avatar}
                    alt={mockInstructor.name}
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -z-10 -top-4 -right-4 w-full h-full rounded-2xl bg-primary/20" />
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-muted/30 mb-20">
          <div className="container-wide">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Users, value: "50K+", label: "Students Taught" },
                { icon: BookOpen, value: "10+", label: "Courses Created" },
                { icon: Award, value: "15+", label: "Enterprise Projects" },
                { icon: Star, value: "4.9", label: "Average Rating" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* My Story / Timeline */}
        <section className="mb-20">
          <div className="container-wide max-w-3xl">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">My Journey</Badge>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                From Student to Instructor
              </h2>
              <p className="text-muted-foreground">
                The path that led me to create Mr Shady
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-px" />

              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div
                    key={item.year}
                    className={`relative flex items-start gap-8 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-8 w-4 h-4 rounded-full bg-primary border-4 border-background md:left-1/2 md:-translate-x-1/2 z-10" />

                    {/* Content */}
                    <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                      <Badge variant="outline" className="mb-2">{item.year}</Badge>
                      <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-muted/30 mb-20">
          <div className="container-wide">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">My Values</Badge>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                What I Believe In
              </h2>
              <p className="text-muted-foreground">
                The principles that guide my teaching and course creation
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title}>
                  <CardContent className="pt-6">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Connect */}
        <section className="mb-20">
          <div className="container-wide max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Connect</Badge>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Let&apos;s Connect
            </h2>
            <p className="text-muted-foreground mb-8">
              Follow me on social media to stay updated with new courses, tips, and tech insights.
            </p>

            <div className="flex items-center justify-center gap-4">
              <Button variant="outline" size="lg" asChild>
                <Link href="https://github.com/adeshsrivastava-ofc" target="_blank">
                  <Github className="mr-2 h-5 w-5" />
                  GitHub
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="https://twitter.com/mrshady" target="_blank">
                  <Twitter className="mr-2 h-5 w-5" />
                  Twitter
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="https://linkedin.com/in/mrshady" target="_blank">
                  <Linkedin className="mr-2 h-5 w-5" />
                  LinkedIn
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="https://youtube.com/@mrshady" target="_blank">
                  <Youtube className="mr-2 h-5 w-5" />
                  YouTube
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section>
          <div className="container-wide">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 via-background to-purple-500/10 border-0 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Learn With Me?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join thousands of students who are building their programming skills and advancing their careers.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/courses">Browse Courses</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">Contact Me</Link>
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
