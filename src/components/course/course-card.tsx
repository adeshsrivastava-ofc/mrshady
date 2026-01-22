"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, BookOpen, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatCurrency, formatDuration, getInitials } from "@/lib/utils";
import type { CourseCard as CourseCardType } from "@/types";

interface CourseCardProps {
  course: CourseCardType;
  className?: string;
}

export function CourseCard({ course, className }: CourseCardProps) {
  const {
    slug,
    title,
    shortDescription,
    thumbnail,
    price,
    salePrice,
    level,
    duration,
    lessonCount,
    rating,
    reviewCount,
    instructor,
  } = course;

  const hasDiscount = salePrice && salePrice < price;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      <Link href={`/courses/${slug}`}>
        <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow duration-300 group">
          {/* Thumbnail */}
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={thumbnail}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Level Badge */}
            <Badge
              className="absolute top-3 left-3 capitalize"
              variant={
                level === "beginner"
                  ? "success"
                  : level === "intermediate"
                  ? "warning"
                  : "destructive"
              }
            >
              {level}
            </Badge>
            {/* Discount Badge */}
            {hasDiscount && (
              <Badge className="absolute top-3 right-3" variant="destructive">
                {Math.round(((price - salePrice) / price) * 100)}% OFF
              </Badge>
            )}
          </div>

          <CardContent className="p-4 space-y-3">
            {/* Title */}
            <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>

            {/* Description */}
            <p className="text-sm text-muted-foreground line-clamp-2">
              {shortDescription}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{formatDuration(duration)}</span>
              </div>
              <div className="flex items-center gap-1">
                <BookOpen className="h-4 w-4" />
                <span>{lessonCount} lessons</span>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{rating.toFixed(1)}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({reviewCount.toLocaleString()} reviews)
              </span>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t">
              {/* Instructor */}
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={instructor.avatar} alt={instructor.name} />
                  <AvatarFallback className="text-xs">
                    {getInitials(instructor.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-muted-foreground truncate max-w-[120px]">
                  {instructor.name}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2">
                {hasDiscount && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatCurrency(price)}
                  </span>
                )}
                <span className="font-bold text-lg text-primary">
                  {formatCurrency(salePrice || price)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

// Loading skeleton for CourseCard
export function CourseCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-video bg-muted animate-pulse" />
      <CardContent className="p-4 space-y-3">
        <div className="h-6 bg-muted animate-pulse rounded" />
        <div className="space-y-2">
          <div className="h-4 bg-muted animate-pulse rounded w-full" />
          <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
        </div>
        <div className="flex gap-4">
          <div className="h-4 bg-muted animate-pulse rounded w-20" />
          <div className="h-4 bg-muted animate-pulse rounded w-24" />
        </div>
        <div className="flex justify-between pt-2 border-t">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 bg-muted animate-pulse rounded-full" />
            <div className="h-4 bg-muted animate-pulse rounded w-20" />
          </div>
          <div className="h-6 bg-muted animate-pulse rounded w-16" />
        </div>
      </CardContent>
    </Card>
  );
}
