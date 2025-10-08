const userService = require('../services/user.service');
const { successResponse } = require('../helpers/response.helper');

exports.register = async (req, res, next) => {
  try {
    const result = await userService.register(req.body);
    return successResponse(res, 201, 'User registered successfully', result);
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const result = await userService.login(req.body);
    return successResponse(res, 200, 'Login successful', result);
  } catch (err) {
    next(err);
  }
};
