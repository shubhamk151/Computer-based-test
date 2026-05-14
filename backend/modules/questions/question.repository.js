import Question from "./question.model.js";
import QuestionOption from "./question.option.model.js";
import ApiError from "../../utils/ApiError.js";
import { Op } from "sequelize";
import sequelize from "../../config/db.js";

const createQuestion = async (questionData) => {
  const { options, ...questionInfo } = questionData;

  // Use transaction to ensure data consistency
  const transaction = await sequelize.transaction();

  try {
    // Create the question within transaction
    const question = new Question(questionInfo);
    await question.save({ transaction });

    // Create options if provided
    if (options && Array.isArray(options) && options.length > 0) {
      const questionOptions = options.map((option, index) => ({
        questionId: question.id,
        optionText: option.text,
        optionImage: option.optionImage || null,
        isCorrect: option.isCorrect || false,
        displayOrder: index + 1,
      }));

      await QuestionOption.bulkCreate(questionOptions, { transaction });
    } else if (options && options.length === 0) {
      // If options array is empty but provided, throw error
      throw new ApiError(400, "At least one option is required");
    }

    // Commit transaction if all operations succeed
    await transaction.commit();

    // Fetch and return question with options after commit
    const createdQuestion = await getQuestionById(question.id);
    return createdQuestion;
  } catch (error) {
    // Only rollback if transaction is not finished
    if (!transaction.finished) {
      await transaction.rollback();
    }

    // Re-throw the error
    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(
      500,
      error.message || "Error creating question with options",
    );
  }
};

const updateQuestion = async (questionId, questionData) => {
  const { options, ...questionInfo } = questionData;

  const transaction = await sequelize.transaction();

  try {
    const question = await Question.findByPk(questionId, { transaction });
    if (!question) {
      await transaction.rollback();
      throw new ApiError(404, "Question not found");
    }

    // Update question fields
    Object.assign(question, questionInfo);
    await question.save({ transaction });

    // Update options if provided
    if (options && Array.isArray(options)) {
      // Delete existing options
      await QuestionOption.destroy({
        where: { questionId },
        transaction,
      });

      // Create new options if array is not empty
      if (options.length > 0) {
        const questionOptions = options.map((option, index) => ({
          questionId: question.id,
          optionText: option.text,
          optionImage: option.optionImage || null,
          isCorrect: option.isCorrect || false,
          displayOrder: index + 1,
        }));

        await QuestionOption.bulkCreate(questionOptions, { transaction });
      } else {
        throw new ApiError(400, "At least one option is required");
      }
    }

    // Commit transaction
    await transaction.commit();

    // Return updated question with options after commit
    const updatedQuestion = await getQuestionById(questionId);
    return updatedQuestion;
  } catch (error) {
    // Only rollback if transaction is not finished
    if (!transaction.finished) {
      await transaction.rollback();
    }

    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(
      500,
      error.message || "Error updating question with options",
    );
  }
};

const deleteQuestion = async (questionId) => {
  const question = await Question.findByPk(questionId);
  if (!question) {
    throw new ApiError(404, "Question not found");
  }
  return await question.destroy();
};

const getQuestionById = async (questionId) => {
  const question = await Question.findByPk(questionId, {
    include: "options",
  });
  if (!question) {
    throw new ApiError(404, "Question not found");
  }
  return question;
};

const getQuestionsByTopicId = async (topicId, filters = {}) => {
  const { page = 1, limit = 10, difficultyLevel, type, status } = filters;
  const offset = (page - 1) * limit;

  const where = {
    topicId,
  };

  if (difficultyLevel) {
    where.difficultyLevel = difficultyLevel;
  }

  if (type) {
    where.type = type;
  }

  if (status) {
    where.status = status;
  }

  const result = await Question.findAndCountAll({
    where,
    limit,
    offset,
    order: [["createdAt", "DESC"]],
    include: "options",
  });

  return result;
};

const getAllQuestions = async (filters = {}) => {
  const {
    page = 1,
    limit = 10,
    search,
    difficultyLevel,
    topicId,
    type,
    status,
  } = filters;
  const offset = (page - 1) * limit;

  const where = {};

  if (search) {
    where.title = {
      [Op.like]: `%${search}%`,
    };
  }

  if (difficultyLevel) {
    where.difficultyLevel = difficultyLevel;
  }

  if (topicId) {
    where.topicId = topicId;
  }

  if (type) {
    where.type = type;
  }

  if (status) {
    where.status = status;
  }

  const result = await Question.findAndCountAll({
    where,
    limit,
    offset,
    order: [["createdAt", "DESC"]],
    include: "options",
  });

  return result;
};

const bulkCreateQuestions = async (questionsData) => {
  const transaction = await sequelize.transaction();
  const results = {
    created: 0,
    failed: 0,
    errors: [],
  };

  try {
    for (let i = 0; i < questionsData.length; i++) {
      try {
        const { options, ...questionInfo } = questionsData[i];

        // Create question in transaction
        const question = new Question(questionInfo);
        await question.save({ transaction });

        // Create options if provided
        if (options && Array.isArray(options) && options.length > 0) {
          const questionOptions = options.map((option, index) => ({
            questionId: question.id,
            optionText: option.text,
            optionImage: option.optionImage || null,
            isCorrect: option.isCorrect || false,
            displayOrder: index + 1,
          }));

          await QuestionOption.bulkCreate(questionOptions, { transaction });
        }

        results.created++;
      } catch (error) {
        results.failed++;
        results.errors.push({
          index: i,
          error: error.message || "Error creating question",
        });
      }
    }

    // Commit transaction after all operations
    await transaction.commit();
    return results;
  } catch (error) {
    // Only rollback if transaction is not finished
    if (!transaction.finished) {
      await transaction.rollback();
    }

    throw new ApiError(500, error.message || "Error creating bulk questions");
  }
};

export default {
  createQuestion,
  updateQuestion,
  deleteQuestion,
  getQuestionById,
  getQuestionsByTopicId,
  getAllQuestions,
  bulkCreateQuestions,
};
