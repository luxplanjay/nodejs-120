import createHttpError from "http-errors";
import { Student } from "../models/student.js";

// studnets?page=1&perPage=5&minAge=5&gender=male&searchText
export const getAllStudents = async (req, res) => {
  const { page = 1, perPage = 5, minAge, gender, searchText } = req.query;
  const skip = (page - 1) * perPage;

  // const studentsQuery = Student.find({
  //   age: { $gte: minAge },
  //   gender: {$eq: gender}
  // });

  const studentsQuery = Student.find({ userId: req.user._id });
  if (minAge) {
    studentsQuery.where("age").gte(minAge);
  }
  if (gender) {
    studentsQuery.where("gender").equals(gender);
  }
  if (searchText) {
    // select on frontend ['male', 'female', 'other'], index on gender
    // studentsQuery.where({ $text: { $search: searchText } });

    // Live input text search. Atlast Search in production, $regex for pet projects
    studentsQuery.where({ name: { $regex: searchText, $options: "i" } });
  }

  const [totalItems, students] = await Promise.all([
    studentsQuery.clone().countDocuments(),
    studentsQuery.skip(skip).limit(perPage),
  ]);

  const totalPages = Math.ceil(totalItems / perPage);

  res.status(200).json({
    page,
    perPage,
    totalItems,
    totalPages,
    students,
  });
};

export const getStudentById = async (req, res) => {
  const { studentId } = req.params;

  const student = await Student.findOne({
    _id: studentId,
    userId: req.user._id,
  });
  if (!student) {
    throw createHttpError(404, "Student not found");
  }

  res.status(200).json(student);
};

export const createStudent = async (req, res) => {
  const student = await Student.create({
    ...req.body,
    userId: req.user._id,
  });

  res.status(201).json(student);
};

export const deleteStudent = async (req, res) => {
  const { studentId } = req.params;

  const student = await Student.findOneAndDelete({
    _id: studentId,
    userId: req.user._id,
  });
  if (!student) {
    throw createHttpError(404, "Student not found");
  }

  res.status(200).json(student);
};

export const updateStudent = async (req, res) => {
  const { studentId } = req.params;

  const student = await Student.findOneAndUpdate(
    { _id: studentId, userId: req.user._id },
    req.body,
    {
      new: true,
    },
  );
  if (!student) {
    throw createHttpError(404, "Student not found");
  }

  res.status(200).json(student);
};
