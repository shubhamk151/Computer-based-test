import { useQuery } from "@tanstack/react-query";
import {
  getAllQuestions,
  getQuestionById,
  getQuestionsByTopic,
} from "../api/questionApi";
import {
  QUESTION_CACHE_TIME,
  QUESTION_STALE_TIME,
} from "./questionCacheConfig";

// Fetch all questions with filtering
export const useGetAllQuestions = (
  page = 1,
  limit = 10,
  difficulty = "",
  type = "",
  search = "",
) => {
  return useQuery({
    queryKey: ["questions", page, limit, difficulty, type, search],
    queryFn: () => getAllQuestions(page, limit, difficulty, type, search),
    staleTime: QUESTION_STALE_TIME,
    gcTime: QUESTION_CACHE_TIME,
  });
};

// Fetch single question
export const useGetQuestionById = (id) => {
  return useQuery({
    queryKey: ["question", id],
    queryFn: () => getQuestionById(id),
    enabled: !!id,
    staleTime: QUESTION_STALE_TIME,
    gcTime: QUESTION_CACHE_TIME,
  });
};

// Fetch questions by topic
export const useGetQuestionsByTopic = (topicId) => {
  return useQuery({
    queryKey: ["questions", "topic", topicId],
    queryFn: () => getQuestionsByTopic(topicId),
    enabled: !!topicId,
    staleTime: QUESTION_STALE_TIME,
    gcTime: QUESTION_CACHE_TIME,
  });
};
