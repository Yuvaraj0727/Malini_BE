const bcrypt = require('bcrypt');
const User = require('../models/user.model');
const { generateToken } = require('../helpers/jwt.helper');
const AppError = require('../helpers/error.helper');

exports.register = async (data) => {
  const { name, phone, password } = data;

  if (!name || !phone || !password) {
    throw new AppError('Name, phone, and password are required', 400);
  }

  const existingUser = await User.findOne({ where: { phone } });
  if (existingUser) {
    throw new AppError('Phone number already registered', 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, phone, password: hashedPassword });

  const token = generateToken({ id: user.id, phone: user.phone });

  return { user: { id: user.id, name: user.name, phone: user.phone }, token };
};

exports.login = async (data) => {
  const { phone, password } = data;

  if (!phone || !password) {
    throw new AppError('Phone and password are required', 400);
  }

  const user = await User.findOne({ where: { phone } });
  if (!user) throw new AppError('Invalid phone or password', 401);

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) throw new AppError('Invalid phone or password', 401);

  const token = generateToken({ id: user.id, phone: user.phone });
  return { user: { id: user.id, name: user.name, phone: user.phone }, token };
};
