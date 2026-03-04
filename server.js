const express = require('express');
const app = express();
const PORT = 3000;

const students = [
  {
    id: 1,
    firstname: "Juan",
    lastname: "Dela Cruz",
    course: "BSIT",
    year_level: 1,
    section: "IT-1A",
    gender: "Male",
  },
  {
    id: 2,
    firstname: "Calvin",
    lastname: "Santos",
    course: "BSCS",
    year_level: 2,
    section: "CS-2B",
    gender: "Female",
  },
  {
    id: 3,
    firstname: "John",
    lastname: "Reyes",
    course: "BSIT",
    year_level: 3,
    section: "IT-3A",
    gender: "Male",
  },
  {
    id: 4,
    firstname: "Brad",
    lastname: "Lim",
    course: "BSIT",
    year_level: 4,
    section: "IT-4C",
    gender: "Male",
  },
  {
    id: 5,
    firstname: "Kevin",
    lastname: "Torres",
    course: "BSIT",
    year_level: 1,
    section: "IT-1C",
    gender: "Male",
  }
];

const studentRoutes = require('./routes/student');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

app.use(express.json());
app.use(logger);

app.use('/api/students', studentRoutes(students));

app.get('/', (req, res) =>  {
    res.send("welcome to express")
});

app.use((req,res)=>{
    res.status(404).json({
        message: "Route not Found"
    });
});

app.use(errorHandler)

app.listen(PORT, () => {
    console.log(`Server running in port ${PORT}`)
});