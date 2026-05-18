import { Exam } from "../models/index.js";
import ApiError from "../../../utils/ApiError.js";
import { Op } from "sequelize";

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
    include: [
      {
        association: "questions",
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
            attributes: [
              "id",
              "option_text",
              "image_url",
              "isCorrect",
              "order_index",
            ],
          },
        ],
      },
    ],
  });
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }
  return exam;
};

const getAllExams = async (filters) => {
  const { page, limit, search, status, sortBy, sortOrder } = filters;

  const offset = (page - 1) * limit;

  const where = {
    isDeleted: false,
  };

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

  if (status) {
    where.status = status;
  }

  const result = await Exam.findAndCountAll({
    where,
    limit,
    offset,
    order: [[sortBy, sortOrder]],
  });

  return result;
};

const addQuestionToExam = async (examId, questionIds) => {
  const exam = await Exam.findByPk(examId);
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  await exam.addQuestions(questionIds);
  return await getExamById(examId);
};

const removeQuestionFromExam = async (examId, questionId) => {
  const exam = await Exam.findByPk(examId);
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  await exam.removeQuestion(questionId);
  return await getExamById(examId);
};

const setExamQuestions = async (examId, questionIds) => {
  const exam = await Exam.findByPk(examId);
  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  await exam.setQuestions(questionIds);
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
