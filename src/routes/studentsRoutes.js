import { Router } from "express";
import {
  getAllStudents,
  getStudentById,
} from "../controllers/studentsController.js";

const router = Router();

router.get("/students", getAllStudents);
router.get("/students/:studentId", getStudentById);

export default router;
