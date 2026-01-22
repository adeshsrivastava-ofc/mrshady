import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mockEnrollments, mockCourses } from "@/data/mock";
import type { Enrollment, Course } from "@/types";

// Extended enrollment type with course data
export interface EnrollmentWithCourse extends Enrollment {
  course: Course;
}

// Mock API functions - replace with real API calls
const fetchUserEnrollments = async (userId: string): Promise<EnrollmentWithCourse[]> => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  
  return mockEnrollments
    .filter((e) => e.userId === userId)
    .map((enrollment) => ({
      ...enrollment,
      course: mockCourses.find((c) => c.id === enrollment.courseId)!,
    }))
    .filter((e) => e.course);
};

const fetchEnrollmentByCourseId = async (
  userId: string,
  courseId: string
): Promise<EnrollmentWithCourse | null> => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  
  const enrollment = mockEnrollments.find(
    (e) => e.userId === userId && e.courseId === courseId
  );
  
  if (!enrollment) return null;
  
  const course = mockCourses.find((c) => c.id === courseId);
  if (!course) return null;
  
  return { ...enrollment, course };
};

const updateLessonProgress = async ({
  lessonId,
  progress,
}: {
  lessonId: string;
  progress: number;
}): Promise<{ success: boolean }> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  // Mock update - in real app, update the enrollment progress
  console.log(`Updated lesson ${lessonId} progress to ${progress}%`);
  
  return { success: true };
};

// Query Keys
export const enrollmentKeys = {
  all: ["enrollments"] as const,
  lists: () => [...enrollmentKeys.all, "list"] as const,
  list: (userId: string) => [...enrollmentKeys.lists(), userId] as const,
  details: () => [...enrollmentKeys.all, "detail"] as const,
  detail: (userId: string, courseId: string) => [...enrollmentKeys.details(), userId, courseId] as const,
};

// Hooks
export function useEnrollments(userId: string | undefined) {
  return useQuery({
    queryKey: enrollmentKeys.list(userId || ""),
    queryFn: () => fetchUserEnrollments(userId!),
    enabled: !!userId,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
}

export function useEnrollment(userId: string | undefined, courseId: string) {
  return useQuery({
    queryKey: enrollmentKeys.detail(userId || "", courseId),
    queryFn: () => fetchEnrollmentByCourseId(userId!, courseId),
    enabled: !!userId && !!courseId,
    staleTime: 1000 * 60 * 2,
  });
}

export function useUpdateLessonProgress() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateLessonProgress,
    onSuccess: () => {
      // Invalidate enrollments to refetch updated progress
      queryClient.invalidateQueries({ queryKey: enrollmentKeys.all });
    },
  });
}

export function useCompletedLessons(userId: string | undefined) {
  const { data: enrollments } = useEnrollments(userId);
  
  return useQuery({
    queryKey: ["completedLessons", userId],
    queryFn: async () => {
      // Calculate total completed lessons across all enrollments
      if (!enrollments) return { total: 0, byDate: {} };
      
      const completedByDate: Record<string, number> = {};
      let total = 0;
      
      enrollments.forEach((enrollment) => {
        const completed = Math.floor(
          (enrollment.progress / 100) * enrollment.course.lessonCount
        );
        total += completed;
        
        // Mock distribution by date
        const date = new Date(enrollment.enrolledAt).toISOString().split("T")[0];
        completedByDate[date] = (completedByDate[date] || 0) + completed;
      });
      
      return { total, byDate: completedByDate };
    },
    enabled: !!enrollments && enrollments.length > 0,
    staleTime: 1000 * 60 * 5,
  });
}
