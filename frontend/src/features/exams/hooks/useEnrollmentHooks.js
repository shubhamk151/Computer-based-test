import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getEnrollmentsByExamId,
  enrollUser,
  bulkEnrollUsers,
  unenrollUser,
} from "../api/enrollmentApi";
import toast from "react-hot-toast";

export const useGetEnrollmentsByExamId = (
  examId,
  page = 1,
  limit = 10,
  shouldFetch = true,
) => {
  return useQuery({
    queryKey: ["enrollments", examId, page, limit],
    queryFn: () => getEnrollmentsByExamId(examId, page, limit),
    enabled: !!examId && shouldFetch,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useEnrollUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ examId, userId, enrolledBy }) =>
      enrollUser(examId, userId, enrolledBy),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["enrollments", variables.examId],
      });
      toast.success("User enrolled successfully!");
    },
    onError: (error) => {
      const errorMsg = error.response?.data?.message || "Failed to enroll user";
      toast.error(errorMsg);
    },
  });
};

export const useBulkEnrollUsers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ examId, userIds }) => bulkEnrollUsers(examId, userIds),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["enrollments", variables.examId],
      });
      toast.success("Users enrolled successfully!");
    },
    onError: (error) => {
      const errorMsg =
        error.response?.data?.message || "Failed to enroll users";
      toast.error(errorMsg);
    },
  });
};

export const useUnenrollUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ examId, userId }) => unenrollUser(examId, userId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["enrollments", variables.examId],
      });
      toast.success("User unenrolled successfully!");
    },
    onError: (error) => {
      const errorMsg =
        error.response?.data?.message || "Failed to unenroll user";
      toast.error(errorMsg);
    },
  });
};
