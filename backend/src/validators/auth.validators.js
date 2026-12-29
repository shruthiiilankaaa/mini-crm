const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(60).required(),
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().min(8).max(72).required(),   // minimum length: use 8
});

const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),  // convert to lowercase
  password: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema };