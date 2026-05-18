import User from "./user.model.js";
import { Op } from "sequelize";

const createUser = async (userData) => {
  const user = new User(userData);
  return await user.save();
};

const findUserByEmail = async (email) => {
  return await User.findOne({ where: { email } });
};

const findUserById = async (id) => {
  return await User.findByPk(id);
};

const getAllUsers = async (filters) => {
  const { offset = 0, limit = 10, role = "", search = "" } = filters;
  const where = {};

  if (role) {
    where.role = role;
  }

  if (search) {
    where[Op.or] = [
      { fullName: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
    ];
  }

  return await User.findAndCountAll({
    where,
    offset,
    limit,
    order: [["created_at", "DESC"]],
  });
};

const deleteUser = async (id) => {
  return await User.destroy({ where: { id } });
};

export default {
  createUser,
  findUserByEmail,
  findUserById,
  getAllUsers,
  deleteUser,
};
