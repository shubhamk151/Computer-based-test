import Exam from "./exam.model.js";
import ApiError from "../../utils/ApiError.js";

const createExam = async (examData) => {
  const exam = new Exam(examData);
  return await exam.save();
};

const updateExam = async (examId, examData) => {
  const exam = await Exam.findByPk(examId);
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }
  Object.assign(exam, examData);
  return await exam.save();
};

const deleteExam = async (examId) => {
  const exam = await Exam.findByPk(examId);
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }
  exam.isDeleted = true;
  return await exam.save();
};

const getExamById = async (examId) => {
  const exam = await Exam.findByPk(examId, {
    include: {
      association: "questions",
      through: { attributes: [] }, // Exclude junction table attributes
      attributes: [
        "id",
        "title",
        "type",
        "marks",
        "negativeMarks",
        "difficultyLevel",
      ],
      include: [
        {
          association: "options",
          attributes: ["id", "optionText", "optionImage", "isCorrect", "displayOrder"],
        },
      ],
    },
  });
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }
  return exam;
};

import { Op } from "sequelize";
const getAllExams = async (filters) => {
  const { page, limit, search, status, sortBy, sortOrder } = filters;

  const offset = (page - 1) * limit;

  const where = {
    isDeleted: false, // Exclude soft-deleted exams
  };

  // SEARCH
  if (search) {
    where[Op.and] = [
      {
        [Op.or]: [
          {
            title: {
              [Op.like]: `%${search}%`,
            },
          },
          {
            description: {
              [Op.like]: `%${search}%`,
            },
          },
        ],
      },
    ];
  }

  // FILTER by status
  if (status) {
    where.status = status;
  }

  const result = await Exam.findAndCountAll({
    where,
    limit,
    offset,
    order: [[sortBy, sortOrder]],
    include: {
      association: "questions",
      through: { attributes: [] }, // Exclude junction table attributes
      attributes: [
        "id",
        "title",
        "type",
        "marks",
        "negativeMarks",
        "difficultyLevel",
      ],
      include: [
        {
          association: "options",
          attributes: ["id", "optionText", "optionImage", "isCorrect", "displayOrder"],
        },
      ],
    },
  });

  return result;
};

const addQuestionToExam = async (examId, questionIds) => {
  const exam = await Exam.findByPk(examId);
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  // Add questions to exam (many-to-many)
  await exam.addQuestions(questionIds);

  // Fetch and return updated exam with questions
  return await getExamById(examId);
};

const removeQuestionFromExam = async (examId, questionId) => {
  const exam = await Exam.findByPk(examId);
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  // Remove question from exam
  await exam.removeQuestion(questionId);

  // Fetch and return updated exam with questions
  return await getExamById(examId);
};

const setExamQuestions = async (examId, questionIds) => {
  const exam = await Exam.findByPk(examId);
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  // Replace all questions (remove old, add new)
  await exam.setQuestions(questionIds);

  // Fetch and return updated exam with questions
  return await getExamById(examId);
};

export default {
  createExam,
  updateExam,
  deleteExam,
  getExamById,
  getAllExams,
  addQuestionToExam,
  removeQuestionFromExam,
  setExamQuestions,
};
