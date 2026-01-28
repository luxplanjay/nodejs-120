import { Router } from "express";
import {
  getAllStudents,
  getStudentById,
  createStudent,
  deleteStudent,
  updateStudent,
} from "../controllers/studentsController.js";
import { celebrate } from "celebrate";
import {
  createStudentSchema,
  getAllStudentsSchema,
  studentParamIdSchema,
  updateStudentSchema,
} from "../validations/studentsValidation.js";
import { authenticate } from "../middleware/authenticate.js";

const router = Router();

router.use("/students", authenticate);

router.get("/students", celebrate(getAllStudentsSchema), getAllStudents);
router.get(
  "/students/:studentId",
  celebrate(studentParamIdSchema),
  getStudentById,
);
router.post("/students", celebrate(createStudentSchema), createStudent);
router.delete(
  "/students/:studentId",
  celebrate(studentParamIdSchema),
  deleteStudent,
);
router.patch(
  "/students/:studentId",
  celebrate(updateStudentSchema),
  updateStudent,
);

export default router;

// HTTP req > middleware cors ... > router.post > celebrate(???) ✅ > createStudent
// HTTP req > middleware cors ... > router.post > celebrate(???) ❌ > errors md
