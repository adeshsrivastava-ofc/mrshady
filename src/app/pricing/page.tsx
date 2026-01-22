import { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckCircle, X, Zap, Shield, Clock, Users } from "lucide-react";
import { PRICING_PLANS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Choose the perfect plan for your learning journey",
};

const faqs = [
  {
    question: "Can I switch plans later?",
    answer: "Yes, you can upgrade or downgrade your plan at any time. If you upgrade, you'll only pay the difference. If you downgrade, you'll receive credit towards future billing.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and in some regions, bank transfers.",
  },
  {
    question: "Is there a refund policy?",
    answer: "Yes! We offer a 30-day money-back guarantee. If you're not satisfied with your purchase, contact us within 30 days for a full refund.",
  },
  {
    question: "Do I get lifetime access with all plans?",
    answer: "The Lifetime plan gives you permanent access to all courses. Monthly and Annual plans give you access as long as your subscription is active.",
  },
  {
    question: "Can I download videos for offline viewing?",
    answer: "Yes, all plans include the ability to download course videos and resources for offline learning through our mobile app.",
  },
  {
    question: "Do you offer team or enterprise pricing?",
    answer: "Yes! Contact us for custom enterprise pricing if you're looking to train a team of 5 or more people.",
  },
];

const comparisonFeatures = [
  { name: "Access to all courses", monthly: true, annual: true, lifetime: true },
  { name: "Download resources", monthly: true, annual: true, lifetime: true },
  { name: "Certificate of completion", monthly: true, annual: true, lifetime: true },
  { name: "Community access", monthly: true, annual: true, lifetime: true },
  { name: "Priority support", monthly: false, annual: true, lifetime: true },
  { name: "Early access to new courses", monthly: false, annual: true, lifetime: true },
  { name: "Exclusive workshops", monthly: false, annual: true, lifetime: true },
  { name: "Future courses included", monthly: false, annual: false, lifetime: true },
  { name: "1-on-1 mentorship session", monthly: false, annual: false, lifetime: true },
  { name: "Private Discord access", monthly: false, annual: false, lifetime: true },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        {/* Hero */}
        <section className="text-center mb-16">
          <div className="container-wide">
            <Badge variant="secondary" className="mb-4">Pricing</Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Invest in Your Future
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your goals. All plans include access to our 
              premium courses and supportive community.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="mb-20">
          <div className="container-wide">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {PRICING_PLANS.map((plan) => {
                const isFeatured = "featured" in plan && plan.featured;
                return (
                  <Card
                    key={plan.id}
                    className={`relative ${
                      isFeatured ? "border-primary shadow-lg scale-105 z-10" : ""
                    }`}
                  >
                    {isFeatured && (
                      <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                        Most Popular
                      </Badge>
                    )}
                    <CardHeader className="text-center pb-2">
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4">
                      <div className="text-center mb-6">
                        <span className="text-5xl font-bold">{formatCurrency(plan.price)}</span>
                        <span className="text-muted-foreground">/{plan.interval}</span>
                        {plan.id === "annual" && (
                          <p className="text-sm text-primary mt-2">
                            Save $149 compared to monthly
                          </p>
                        )}
                      </div>

                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Button
                        className="w-full"
                        size="lg"
                        variant={isFeatured ? "default" : "outline"}
                      >
                        {plan.id === "lifetime" ? "Get Lifetime Access" : "Get Started"}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 bg-muted/30 mb-20">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Why Choose Mr Shady?
              </h2>
              <p className="text-muted-foreground">
                Everything you need to master programming and advance your career
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Zap,
                  title: "High-Quality Content",
                  description: "Every course is carefully crafted with production-quality videos and real-world projects.",
                },
                {
                  icon: Shield,
                  title: "30-Day Guarantee",
                  description: "Not satisfied? Get a full refund within 30 days, no questions asked.",
                },
                {
                  icon: Clock,
                  title: "Learn at Your Pace",
                  description: "Access courses anytime, anywhere. Learn on your schedule with lifetime access.",
                },
                {
                  icon: Users,
                  title: "Active Community",
                  description: "Join thousands of developers. Get help, share projects, and network.",
                },
              ].map((feature) => (
                <Card key={feature.title}>
                  <CardContent className="pt-6">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="mb-20">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Compare Plans
              </h2>
              <p className="text-muted-foreground">
                See what&apos;s included in each plan
              </p>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[600px] max-w-4xl mx-auto">
                <div className="grid grid-cols-4 gap-4 py-4 border-b font-semibold">
                  <div>Feature</div>
                  <div className="text-center">Monthly</div>
                  <div className="text-center">Annual</div>
                  <div className="text-center">Lifetime</div>
                </div>
                {comparisonFeatures.map((feature) => (
                  <div
                    key={feature.name}
                    className="grid grid-cols-4 gap-4 py-4 border-b items-center"
                  >
                    <div className="text-sm">{feature.name}</div>
                    <div className="text-center">
                      {feature.monthly ? (
                        <CheckCircle className="h-5 w-5 text-primary mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                      )}
                    </div>
                    <div className="text-center">
                      {feature.annual ? (
                        <CheckCircle className="h-5 w-5 text-primary mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                      )}
                    </div>
                    <div className="text-center">
                      {feature.lifetime ? (
                        <CheckCircle className="h-5 w-5 text-primary mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-20">
          <div className="container-wide max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Got questions? We&apos;ve got answers.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="border rounded-lg px-4"
                >
                  <AccordionTrigger className="hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section>
          <div className="container-wide">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 via-background to-purple-500/10 border-0 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Start Learning?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join thousands of developers who have transformed their careers with our courses.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/auth/register">Get Started Free</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/courses">Browse Courses</Link>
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
