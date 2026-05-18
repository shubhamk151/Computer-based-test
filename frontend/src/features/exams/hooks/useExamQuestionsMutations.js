import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addQuestionsToExam,
  setExamQuestions,
  removeQuestionFromExam,
} from "../api/examApi";

// Add questions to exam with optimistic update
export const useAddQuestionsToExam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, questionIds }) => addQuestionsToExam(id, questionIds),
    onMutate: async (variables) => {
      const { id, questionIds } = variables;

      await queryClient.cancelQueries({ queryKey: ["exam", id] });

      const previousData = queryClient.getQueryData(["exam", id]);

      // Optimistically update question count
      queryClient.setQueryData(["exam", id], (old) => ({
        ...old,
        exam: {
          ...old?.exam,
          questionCount: (old?.exam?.questionCount || 0) + questionIds.length,
        },
      }));

      return { previousData };
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(["exam", variables.id], (old) => ({
        ...old,
        exam: data.exam || data,
      }));
      queryClient.invalidateQueries({ queryKey: ["exams"] });
    },
    onError: (err, variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["exam", variables.id], context.previousData);
      }
      console.error("Error adding questions:", err);
    },
  });
};

// Set exam questions with optimistic update
export const useSetExamQuestions = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, questionIds }) => setExamQuestions(id, questionIds),
    onMutate: async (variables) => {
      const { id, questionIds } = variables;

      await queryClient.cancelQueries({ queryKey: ["exam", id] });

      const previousData = queryClient.getQueryData(["exam", id]);

      queryClient.setQueryData(["exam", id], (old) => ({
        ...old,
        exam: {
          ...old?.exam,
          questionCount: questionIds.length,
        },
      }));

      return { previousData };
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(["exam", variables.id], (old) => ({
        ...old,
        exam: data.exam || data,
      }));
      queryClient.invalidateQueries({ queryKey: ["exams"] });
    },
    onError: (err, variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["exam", variables.id], context.previousData);
      }
      console.error("Error setting questions:", err);
    },
  });
};

// Remove question from exam with optimistic update
export const useRemoveQuestionFromExam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, questionId }) => removeQuestionFromExam(id, questionId),
    onMutate: async (variables) => {
      const { id } = variables;

      await queryClient.cancelQueries({ queryKey: ["exam", id] });

      const previousData = queryClient.getQueryData(["exam", id]);

      queryClient.setQueryData(["exam", id], (old) => ({
        ...old,
        exam: {
          ...old?.exam,
          questionCount: Math.max(0, (old?.exam?.questionCount || 1) - 1),
        },
      }));

      return { previousData };
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(["exam", variables.id], (old) => ({
        ...old,
        exam: data.exam || data,
      }));
      queryClient.invalidateQueries({ queryKey: ["exams"] });
    },
    onError: (err, variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["exam", variables.id], context.previousData);
      }
      console.error("Error removing question:", err);
    },
  });
};
