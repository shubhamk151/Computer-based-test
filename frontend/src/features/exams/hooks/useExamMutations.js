import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createExam,
  updateExam,
  deleteExam,
  updateExamQuestion,
  deleteExamQuestion,
  createExamQuestion,
} from "../api/examApi";

// Create exam with optimistic update
export const useCreateExam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createExam,
    onMutate: async (newExam) => {
      // Cancel ongoing queries
      await queryClient.cancelQueries({ queryKey: ["exams"] });

      // Get previous data
      const previousData = queryClient.getQueryData(["exams"]);

      // Optimistically update cache with temporary ID
      const optimisticExam = {
        ...newExam,
        id: -Date.now(), // Temporary ID
      };

      // Update all exams queries
      queryClient.setQueryData(["exams"], (old) => {
        if (!old) return { exams: [optimisticExam], meta: { total: 1 } };
        return {
          ...old,
          exams: [optimisticExam, ...(old.exams || [])],
          meta: {
            ...old.meta,
            total: (old.meta?.total || 0) + 1,
          },
        };
      });

      return { previousData };
    },
    onSuccess: () => {
      // Update with actual data from server
      queryClient.invalidateQueries({ queryKey: ["exams"] });
    },
    onError: (err, newExam, context) => {
      // Rollback on error
      if (context?.previousData) {
        queryClient.setQueryData(["exams"], context.previousData);
      }
      console.error("Error creating exam:", err);
    },
  });
};

// Update exam with optimistic update
export const useUpdateExam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateExam(id, data),
    onMutate: async (variables) => {
      const { id, data } = variables;

      // Cancel ongoing queries
      await queryClient.cancelQueries({ queryKey: ["exam", id] });
      await queryClient.cancelQueries({ queryKey: ["exams"] });

      // Get previous data
      const previousExamData = queryClient.getQueryData(["exam", id]);
      const previousAllExamsData = queryClient.getQueryData(["exams"]);

      // Optimistically update single exam
      queryClient.setQueryData(["exam", id], (old) => ({
        ...old,
        exam: { ...old?.exam, ...data },
      }));

      // Optimistically update exams list
      queryClient.setQueryData(["exams"], (old) => ({
        ...old,
        exams: (old?.exams || []).map((exam) =>
          exam.id === id ? { ...exam, ...data } : exam,
        ),
      }));

      return { previousExamData, previousAllExamsData };
    },
    onSuccess: (data, variables) => {
      // Update with actual data from server
      queryClient.setQueryData(["exam", variables.id], (old) => ({
        ...old,
        exam: data.exam || data,
      }));
      queryClient.invalidateQueries({ queryKey: ["exams"] });
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousExamData) {
        queryClient.setQueryData(
          ["exam", variables.id],
          context.previousExamData,
        );
      }
      if (context?.previousAllExamsData) {
        queryClient.setQueryData(["exams"], context.previousAllExamsData);
      }
      console.error("Error updating exam:", err);
    },
  });
};

// Delete exam with optimistic update
export const useDeleteExam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteExam,
    onMutate: async (id) => {
      // Cancel ongoing queries
      await queryClient.cancelQueries({ queryKey: ["exams"] });
      await queryClient.cancelQueries({ queryKey: ["exam", id] });

      // Get previous data
      const previousData = queryClient.getQueryData(["exams"]);

      // Optimistically remove from list
      queryClient.setQueryData(["exams"], (old) => ({
        ...old,
        exams: (old?.exams || []).filter((exam) => exam.id !== id),
        meta: {
          ...old?.meta,
          total: Math.max(0, (old?.meta?.total || 1) - 1),
        },
      }));

      // Remove single exam cache
      queryClient.removeQueries({ queryKey: ["exam", id] });

      return { previousData };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] });
    },
    onError: (err, id, context) => {
      // Rollback on error
      if (context?.previousData) {
        queryClient.setQueryData(["exams"], context.previousData);
      }
      console.error("Error deleting exam:", err);
    },
  });
};

// Update question within exam
export const useUpdateExamQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ examId, questionId, data }) =>
      updateExamQuestion(examId, questionId, data),
    onMutate: async (variables) => {
      const { examId, questionId } = variables;

      // Cancel ongoing queries
      await queryClient.cancelQueries({ queryKey: ["exam", examId] });

      // Get previous data
      const previousData = queryClient.getQueryData(["exam", examId]);

      return { previousData };
    },
    onSuccess: (data, variables) => {
      // Refetch the exam to get updated questions
      queryClient.invalidateQueries({ queryKey: ["exam", variables.examId] });
    },
    onError: (err, variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(
          ["exam", variables.examId],
          context.previousData,
        );
      }
      console.error("Error updating question:", err);
      console.error("Error response:", err.response?.data);
      console.error("Request data was:", variables.data);
    },
  });
};

// Delete question from exam
export const useDeleteExamQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ examId, questionId }) =>
      deleteExamQuestion(examId, questionId),
    onMutate: async (variables) => {
      const { examId, questionId } = variables;

      // Cancel ongoing queries
      await queryClient.cancelQueries({ queryKey: ["exam", examId] });

      // Get previous data
      const previousData = queryClient.getQueryData(["exam", examId]);

      // Optimistically remove the question from the exam
      queryClient.setQueryData(["exam", examId], (old) => {
        if (!old?.exam?.questions) return old;
        return {
          ...old,
          exam: {
            ...old.exam,
            questions: old.exam.questions.filter((q) => q.id !== questionId),
          },
        };
      });

      return { previousData };
    },
    onSuccess: (data, variables) => {
      // Refetch the exam to ensure consistency
      queryClient.invalidateQueries({ queryKey: ["exam", variables.examId] });
    },
    onError: (err, variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(
          ["exam", variables.examId],
          context.previousData,
        );
      }
      console.error("Error deleting question:", err);
    },
  });
};

// Create question in exam
export const useCreateExamQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ examId, data }) => createExamQuestion(examId, data),
    onMutate: async (variables) => {
      const { examId } = variables;

      // Cancel ongoing queries
      await queryClient.cancelQueries({ queryKey: ["exam", examId] });

      // Get previous data
      const previousData = queryClient.getQueryData(["exam", examId]);

      return { previousData };
    },
    onSuccess: (data, variables) => {
      // Refetch the exam to get updated questions
      queryClient.invalidateQueries({ queryKey: ["exam", variables.examId] });
    },
    onError: (err, variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(
          ["exam", variables.examId],
          context.previousData,
        );
      }
      console.error("Error creating question:", err);
    },
  });
};
