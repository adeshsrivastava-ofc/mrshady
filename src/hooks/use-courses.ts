import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mockCourses } from "@/data/mock";
import type { Course } from "@/types";

// Mock API functions - replace with real API calls
const fetchCourses = async (): Promise<Course[]> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return mockCourses;
};

const fetchCourseBySlug = async (slug: string): Promise<Course | null> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockCourses.find((course) => course.slug === slug) || null;
};

const fetchCourseById = async (id: string): Promise<Course | null> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockCourses.find((course) => course.id === id) || null;
};

const fetchFeaturedCourses = async (): Promise<Course[]> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return mockCourses.filter((course) => course.isFeatured);
};

// Query Keys
export const courseKeys = {
  all: ["courses"] as const,
  lists: () => [...courseKeys.all, "list"] as const,
  list: (filters: Record<string, unknown>) => [...courseKeys.lists(), filters] as const,
  details: () => [...courseKeys.all, "detail"] as const,
  detail: (id: string) => [...courseKeys.details(), id] as const,
  detailBySlug: (slug: string) => [...courseKeys.details(), "slug", slug] as const,
  featured: () => [...courseKeys.all, "featured"] as const,
};

// Hooks
export function useCourses(filters?: { category?: string; level?: string; search?: string }) {
  return useQuery({
    queryKey: courseKeys.list(filters || {}),
    queryFn: async () => {
      const courses = await fetchCourses();
      
      let filtered = courses;
      
      if (filters?.category && filters.category !== "all") {
        filtered = filtered.filter((c) => c.category === filters.category);
      }
      
      if (filters?.level && filters.level !== "all") {
        filtered = filtered.filter((c) => c.level === filters.level);
      }
      
      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(
          (c) =>
            c.title.toLowerCase().includes(searchLower) ||
            c.description.toLowerCase().includes(searchLower)
        );
      }
      
      return filtered;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useCourse(id: string) {
  return useQuery({
    queryKey: courseKeys.detail(id),
    queryFn: () => fetchCourseById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}

export function useCourseBySlug(slug: string) {
  return useQuery({
    queryKey: courseKeys.detailBySlug(slug),
    queryFn: () => fetchCourseBySlug(slug),
    enabled: !!slug,
    staleTime: 1000 * 60 * 5,
  });
}

export function useFeaturedCourses() {
  return useQuery({
    queryKey: courseKeys.featured(),
    queryFn: fetchFeaturedCourses,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

// Mutations
export function useEnrollInCourse() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ courseId }: { courseId: string; userId: string }) => {
      // Mock enrollment - replace with real API
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return { success: true, courseId };
    },
    onSuccess: () => {
      // Invalidate and refetch related queries
      queryClient.invalidateQueries({ queryKey: courseKeys.all });
    },
  });
}
