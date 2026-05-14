import questionService from "./question.service.js";
import asyncHandler from "../../middlewares/asyncHandler.js";

export const createQuestion = asyncHandler(async (req, res) => {
  const question = await questionService.createQuestion(req.body);
  res.status(201).json({ success: true, question });
});

export const updateQuestion = asyncHandler(async (req, res) => {
  const question = await questionService.updateQuestion(
    req.params.id,
    req.body,
  );
  res.status(200).json({ success: true, question });
});

export const getQuestionById = asyncHandler(async (req, res) => {
  const question = await questionService.getQuestionById(req.params.id);
  res.status(200).json({ success: true, question });
});

export const deleteQuestion = asyncHandler(async (req, res) => {
  await questionService.deleteQuestion(req.params.id);
  res
    .status(200)
    .json({ success: true, message: "Question deleted successfully" });
});

export const getQuestionsByTopicId = asyncHandler(async (req, res) => {
  const result = await questionService.getQuestionsByTopicId(
    req.params.topicId,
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

export const getAllQuestions = asyncHandler(async (req, res) => {
  const result = await questionService.getAllQuestions(req.query);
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

export const bulkCreateQuestions = asyncHandler(async (req, res) => {
  const result = await questionService.bulkCreateQuestions(req.body);
  res.status(201).json({
    success: true,
    message: `${result.created} questions created successfully`,
    created: result.created,
    failed: result.failed,
    errors: result.errors,
  });
});
