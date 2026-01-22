import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Trophy, TrendingUp, ArrowRight, PlayCircle } from "lucide-react";
import { mockEnrollments, mockUser } from "@/data/mock";
import { formatDuration } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your learning dashboard",
};

export default function DashboardPage() {
  const stats = [
    {
      title: "Courses Enrolled",
      value: mockEnrollments.length,
      icon: BookOpen,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Hours Learned",
      value: "24",
      icon: Clock,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Certificates",
      value: "1",
      icon: Trophy,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      title: "Streak Days",
      value: "7",
      icon: TrendingUp,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold">Welcome back, {mockUser.name.split(" ")[0]}! 👋</h1>
        <p className="text-muted-foreground mt-1">
          Continue where you left off and keep building your skills.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Continue Learning */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Continue Learning</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/app/courses">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {mockEnrollments.filter((e) => e.course).map((enrollment) => (
            <Card key={enrollment.id} className="overflow-hidden">
              <div className="flex">
                <div
                  className="w-40 bg-cover bg-center hidden md:block"
                  style={{ backgroundImage: `url(${enrollment.course!.thumbnail})` }}
                />
                <CardContent className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="secondary" className="capitalize">
                      {enrollment.course!.level}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {formatDuration(enrollment.course!.duration)}
                    </span>
                  </div>
                  <h3 className="font-semibold mb-2 line-clamp-1">
                    {enrollment.course!.title}
                  </h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{enrollment.progress}%</span>
                    </div>
                    <Progress value={enrollment.progress} />
                  </div>
                  <Button size="sm" className="w-full" asChild>
                    <Link href={`/app/courses/${enrollment.course!.id}`}>
                      <PlayCircle className="mr-2 h-4 w-4" />
                      Continue
                    </Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Browse Courses</h3>
                <p className="text-sm text-muted-foreground">Explore new topics</p>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-green-500/10">
                <Trophy className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold">Certificates</h3>
                <p className="text-sm text-muted-foreground">View your achievements</p>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-yellow-500/10">
                <TrendingUp className="h-6 w-6 text-yellow-500" />
              </div>
              <div>
                <h3 className="font-semibold">Track Progress</h3>
                <p className="text-sm text-muted-foreground">See your stats</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
