// Course hooks
export {
  useCourses,
  useCourse,
  useCourseBySlug,
  useFeaturedCourses,
  useEnrollInCourse,
  courseKeys,
} from "./use-courses";

// Auth hooks
export {
  useCurrentUser,
  useLogin,
  useRegister,
  useLogout,
  useUpdateProfile,
  authKeys,
} from "./use-auth";

// Enrollment hooks
export {
  useEnrollments,
  useEnrollment,
  useUpdateLessonProgress,
  useCompletedLessons,
  enrollmentKeys,
} from "./use-enrollments";
export type { EnrollmentWithCourse } from "./use-enrollments";
