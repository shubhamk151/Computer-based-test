import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createQuestion,
  updateQuestion,
  deleteQuestion,
} from "../api/questionApi";

// Create question with optimistic update
export const useCreateQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createQuestion,
    onMutate: async (newQuestion) => {
      await queryClient.cancelQueries({ queryKey: ["questions"] });

      const previousData = queryClient.getQueryData(["questions"]);

      const optimisticQuestion = {
        ...newQuestion,
        id: -Date.now(),
      };

      queryClient.setQueryData(["questions"], (old) => {
        if (!old)
          return { questions: [optimisticQuestion], meta: { total: 1 } };
        return {
          ...old,
          questions: [optimisticQuestion, ...(old.questions || [])],
          meta: {
            ...old.meta,
            total: (old.meta?.total || 0) + 1,
          },
        };
      });

      return { previousData };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
    onError: (err, newQuestion, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["questions"], context.previousData);
      }
      console.error("Error creating question:", err);
    },
  });
};

// Update question with optimistic update
export const useUpdateQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateQuestion(id, data),
    onMutate: async (variables) => {
      const { id, data } = variables;

      await queryClient.cancelQueries({ queryKey: ["question", id] });
      await queryClient.cancelQueries({ queryKey: ["questions"] });

      const previousQuestionData = queryClient.getQueryData(["question", id]);
      const previousAllQuestionsData = queryClient.getQueryData(["questions"]);

      queryClient.setQueryData(["question", id], (old) => ({
        ...old,
        question: { ...old?.question, ...data },
      }));

      queryClient.setQueryData(["questions"], (old) => ({
        ...old,
        questions: (old?.questions || []).map((q) =>
          q.id === id ? { ...q, ...data } : q,
        ),
      }));

      return { previousQuestionData, previousAllQuestionsData };
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(["question", variables.id], (old) => ({
        ...old,
        question: data.question || data,
      }));
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
    onError: (err, variables, context) => {
      if (context?.previousQuestionData) {
        queryClient.setQueryData(
          ["question", variables.id],
          context.previousQuestionData,
        );
      }
      if (context?.previousAllQuestionsData) {
        queryClient.setQueryData(
          ["questions"],
          context.previousAllQuestionsData,
        );
      }
      console.error("Error updating question:", err);
    },
  });
};

// Delete question with optimistic update
export const useDeleteQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteQuestion,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["questions"] });
      await queryClient.cancelQueries({ queryKey: ["question", id] });

      const previousData = queryClient.getQueryData(["questions"]);

      queryClient.setQueryData(["questions"], (old) => ({
        ...old,
        questions: (old?.questions || []).filter((q) => q.id !== id),
        meta: {
          ...old?.meta,
          total: Math.max(0, (old?.meta?.total || 1) - 1),
        },
      }));

      queryClient.removeQueries({ queryKey: ["question", id] });

      return { previousData };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
    onError: (err, id, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["questions"], context.previousData);
      }
      console.error("Error deleting question:", err);
    },
  });
};
