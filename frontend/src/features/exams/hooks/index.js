// Re-export all exam hooks from individual modules
export { useGetAllExams, useGetExamById } from "./useExamQueries";
export {
  useCreateExam,
  useUpdateExam,
  useDeleteExam,
  useUpdateExamQuestion,
  useDeleteExamQuestion,
  useCreateExamQuestion,
} from "./useExamMutations";
export {
  useAddQuestionsToExam,
  useSetExamQuestions,
  useRemoveQuestionFromExam,
} from "./useExamQuestionsMutations";
export {
  useGetEnrollmentsByExamId,
  useEnrollUser,
  useBulkEnrollUsers,
  useUnenrollUser,
} from "./useEnrollmentHooks";
export { EXAM_CACHE_TIME, EXAM_STALE_TIME } from "./examCacheConfig";
