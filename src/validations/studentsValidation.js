import { Joi, Segments } from "celebrate";
import { isValidObjectId } from "mongoose";

export const getAllStudentsSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1),
    perPage: Joi.number().integer().min(5).max(15),
    minAge: Joi.number().integer().positive(),
    gender: Joi.string().valid("male", "female", "other"),
    searchText: Joi.string().trim().allow(""),
  }),
};

export const createStudentSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(15).required(),
    age: Joi.number().integer().min(10).max(80).required().messages({
      "number.base": "Hello hello hello",
      "number.min": "age must be at less then 10 hahaha",
      "number.integer": "📚",
    }),
    onDuty: Joi.boolean(),
    avgMark: Joi.number().min(1).max(15).required(),
    gender: Joi.string().valid("male", "female", "other").required(),
  }),
};

const objectIdValidator = (value, helpers) => {
  if (!isValidObjectId(value)) {
    return helpers.message("🐷");
  }
  return value;
};

export const studentParamIdSchema = {
  [Segments.PARAMS]: Joi.object({
    studentId: Joi.string().custom(objectIdValidator).required(),
  }),
};

export const updateStudentSchema = {
  [Segments.PARAMS]: Joi.object({
    studentId: Joi.string().custom(objectIdValidator).required(),
  }),
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(15),
    age: Joi.number().integer().min(10).max(80),
    onDuty: Joi.boolean(),
    avgMark: Joi.number().min(1).max(15),
    gender: Joi.string().valid("male", "female", "other"),
  }).min(1),
};
