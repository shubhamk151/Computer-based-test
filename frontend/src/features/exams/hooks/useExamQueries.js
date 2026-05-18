import { useQuery } from "@tanstack/react-query";
import { getAllExams, getExamById } from "../api/examApi";
import { EXAM_CACHE_TIME, EXAM_STALE_TIME } from "./examCacheConfig";

// Fetch all exams with optimized caching
export const useGetAllExams = (
  page = 1,
  limit = 10,
  status = "",
  search = "",
) => {
  return useQuery({
    queryKey: ["exams", page, limit, status, search],
    queryFn: () => getAllExams(page, limit, status, search),
    staleTime: EXAM_STALE_TIME,
    gcTime: EXAM_CACHE_TIME,
  });
};

// Fetch single exam with optimized caching
export const useGetExamById = (id) => {
  return useQuery({
    queryKey: ["exam", id],
    queryFn: () => getExamById(id),
    enabled: !!id,
    staleTime: EXAM_STALE_TIME,
    gcTime: EXAM_CACHE_TIME,
  });
};
