import questionService from "./question.service.js";
import asyncHandler from "../../middlewares/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";

export const createQuestionForExam = asyncHandler(async (req, res) => {
  const { examId } = req.params;
  const questionData = {
    ...req.body,
    exam_id: parseInt(examId),
  };
  const question = await questionService.createQuestion(questionData);
  res.status(201).json({ success: true, question });
});

export const getQuestionsByExamId = asyncHandler(async (req, res) => {
  const { examId } = req.params;
  const result = await questionService.getQuestionsByExamId(
    parseInt(examId),
    req.query,
  );
  res.status(200).json({
    success: true,
    questions: result.rows,
    meta: {
      total: result.count,
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10,
      totalPages: Math.ceil(result.count / (parseInt(req.query.limit) || 10)),
    },
  });
});

export const getExamQuestionById = asyncHandler(async (req, res) => {
  const { examId, id } = req.params;
  const question = await questionService.getQuestionById(id);

  // Verify question belongs to exam
  if (question.exam_id !== parseInt(examId)) {
    throw new ApiError(404, "Question not found in this exam");
  }

  res.status(200).json({ success: true, question });
});

export const updateExamQuestion = asyncHandler(async (req, res) => {
  const { examId, id } = req.params;
  const question = await questionService.getQuestionById(id);

  // Verify question belongs to exam
  if (question.exam_id !== parseInt(examId)) {
    throw new ApiError(404, "Question not found in this exam");
  }

  const updatedQuestion = await questionService.updateQuestion(id, req.body);
  res.status(200).json({ success: true, question: updatedQuestion });
});

export const deleteExamQuestion = asyncHandler(async (req, res) => {
  const { examId, id } = req.params;
  const question = await questionService.getQuestionById(id);

  // Verify question belongs to exam
  if (question.exam_id !== parseInt(examId)) {
    throw new ApiError(404, "Question not found in this exam");
  }

  await questionService.deleteQuestion(id);
  res
    .status(200)
    .json({ success: true, message: "Question deleted successfully" });
});
