// This file has been refactored into separate modules for better organization.
// Please import from the specific modules or use the index.js for all exports:

// Direct imports:
// import { useGetAllExams, useGetExamById } from './useExamQueries';
// import { useCreateExam, useUpdateExam, useDeleteExam } from './useExamMutations';
// import { useAddQuestionsToExam, useSetExamQuestions, useRemoveQuestionFromExam } from './useExamQuestionsMutations';

// Or import from index for all exports:
// import { useGetAllExams, useCreateExam, useUpdateExam, useDeleteExam, ... } from './index';

export { useGetAllExams, useGetExamById } from "./useExamQueries";
export {
  useCreateExam,
  useUpdateExam,
  useDeleteExam,
} from "./useExamMutations";
export {
  useAddQuestionsToExam,
  useSetExamQuestions,
  useRemoveQuestionFromExam,
} from "./useExamQuestionsMutations";
export { EXAM_CACHE_TIME, EXAM_STALE_TIME } from "./examCacheConfig";
