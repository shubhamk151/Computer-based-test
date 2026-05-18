import examService from "../services/exam.service.js";
import asyncHandler from "../../../middlewares/asyncHandler.js";

export const createExam = asyncHandler(async (req, res) => {
  const examData = {
    ...req.body,
    createdBy: req.user.id,
  };
  const exam = await examService.createExam(examData);
  res.status(201).json({ success: true, exam });
});

export const updateExam = asyncHandler(async (req, res) => {
  const exam = await examService.updateExam(req.params.id, req.body);
  res.status(200).json({ success: true, exam });
});

export const getExamById = asyncHandler(async (req, res) => {
  const exam = await examService.getExamById(req.params.id);
  res.status(200).json({ success: true, exam });
});

export const deleteExam = asyncHandler(async (req, res) => {
  await examService.deleteExam(req.params.id);
  res.status(200).json({ success: true, message: "Exam deleted successfully" });
});

export const getAllExams = asyncHandler(async (req, res) => {
  const result = await examService.getAllExams(req.query);
  res.status(200).json({
    success: true,
    exams: result.rows,
    meta: {
      total: result.count,
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10,
      status: req.query.status || "",
      search: req.query.search || "",
      totalPages: Math.ceil(result.count / (parseInt(req.query.limit) || 10)),
    },
  });
});

export const addQuestionsToExam = asyncHandler(async (req, res) => {
  const exam = await examService.addQuestionToExam(
    req.params.id,
    req.body.questionIds,
  );
  res.status(200).json({
    success: true,
    message: "Questions added to exam",
    exam,
  });
});

export const removeQuestionFromExam = asyncHandler(async (req, res) => {
  const exam = await examService.removeQuestionFromExam(
    req.params.id,
    req.params.questionId,
  );
  res.status(200).json({
    success: true,
    message: "Question removed from exam",
    exam,
  });
});

export const setExamQuestions = asyncHandler(async (req, res) => {
  const exam = await examService.setExamQuestions(
    req.params.id,
    req.body.questionIds,
  );
  res.status(200).json({
    success: true,
    message: "Exam questions updated",
    exam,
  });
});
