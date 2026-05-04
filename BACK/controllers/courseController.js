import {
  findAllCourses,
  findCourseById,
  createCourseService,
  updateCourseService,
  deleteCourseService,
} from "../services/courseService.js";

export const getAllCourses = async (req, res) => {
  try {
    const courses = await findAllCourses();
    res.status(200).json(courses);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await findCourseById(req.params.id);
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.status(200).json(course);
  } catch (err) {
    res.status(404).json({ error: "Course not found" });
  }
};

export const createCourse = async (req, res) => {
  try {
    const { title, description, credits, instructor } = req.body;
    const course = await createCourseService({ title, description, credits, instructor });
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const updated = await updateCourseService(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Course not found" });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const deleted = await deleteCourseService(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Course not found" });
    res.status(200).json({ message: "Course deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};