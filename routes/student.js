const express = require('express');

module.exports = (students) => {
  const router = express.Router();


  router.get('/', (req, res) => {
    res.json(students);
  });

   router.get('/:id', (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "ID must be a number" });
    }

    const student = students.find((s) => s.id === id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  });


  router.post('/', (req, res) => {
    const student = req.body;


    if (!student || !student.firstname || !student.lastname) {
      return res.status(400).json({ message: "firstname and lastname are required" });
    }

    students.push(student);
    res.status(201).json(student);
  });

  return router;
};