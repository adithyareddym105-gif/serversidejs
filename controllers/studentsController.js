const studentsService = require("../services/studentsService")

const getAllStudents = (req, res) => {
  const students = studentsService.getAllStudents()
  res.json(students)
}

const getStudentById = (req, res) => {
  const student = studentsService.getStudentById(req.params.id)
  if (!student) return res.status(404).json({ error: "Student not found" })
  res.json(student)
}

const createStudent = (req, res) => {
  const newStudent = studentsService.createStudent(req.body)
  res.status(201).json(newStudent)
}

const updateStudent = (req, res) => {
  const updated = studentsService.updateStudent(req.params.id, req.body)
  if (!updated) return res.status(404).json({ error: "Student not found" })
  res.json(updated)
}

const deleteStudent = (req, res) => {
  const result = studentsService.deleteStudent(req.params.id)
  if (!result) return res.status(404).json({ error: "Student not found" })
  res.json(result)
}

module.exports = { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent }