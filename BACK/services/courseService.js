import Course from "../models/courseModel.js";

export const findAllCourses = async () => {
  return await Course.find();
};

export const findCourseById = async (id) => {
  return await Course.findById(id);
};

export const createCourseService = async (data) => {
  const course = new Course(data);
  return await course.save();
};

export const updateCourseService = async (id, data) => {
  return await Course.findByIdAndUpdate(id, data, { new: true });
};

export const deleteCourseService = async (id) => {
  return await Course.findByIdAndDelete(id);
};