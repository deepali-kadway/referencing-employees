const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const Employers = [
    {
        id: 1,
        name: "Shawna",
        department: "Engineering",
        salary: 70000
    },
    {
        id: 2,
        name: "Leane",
        department: "Data Science",
        salary: 90000
    },
    {
        id: 3,
        name: "Mike",
        department: "Media Production",
        salary: 80000
    }
];

// Get all employers data
app.get('/employers', (req, res) => {
    if (!req) {
        return res.status(400).send({ message: "Bad Request" });
    } else {
        res.status(200).send(Employers);
    }
});

// Add an employer to your data
app.post('/employers', (req, res) => {
    if (!req.body.name || !req.body.department || !req.body.salary) {
        return res.status(400).send({ message: "Bad request. Missing fields are required." });
    }
    try {
        const newEmployer = {
            id: Employers.length + 1,
            name: req.body.name,
            department: req.body.department,
            salary: req.body.salary
        };
        Employers.push(newEmployer);
        res.status(201).send(newEmployer);
    } catch (error) {
        res.status(500).send({ message: "Internal Server Error", error: error.message });
    }
});

// Update an employer's data
app.patch('/employers/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const employer = Employers.find(e => e.id === id);
    if (!employer) {
        return res.status(404).send({ message: "Employer not found" });
    } else {
        employer.name = req.body.name;
        employer.department = req.body.department;
        employer.salary = req.body.salary;
        res.status(200).send(employer);
    }
});

// Delete an employer’s data
app.delete('/employers/:id', (req,res) => {
     const id = parseInt(req.params.id);
    const employer = Employers.find(e => e.id === id);
    if (!employer) {
        return res.status(404).send({ message: "Employer not found" });
    } else {
       var index = Employers.indexOf(employer);
       Employers.splice(index, 1) // removes 1 element from the index of the employer array.
       res.status(200).send({ message: "Employer deleted successfully." });
    }
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
