// 1. Create an array of 5 students

let students = [
    {
        name: "kholoud",
        age: 20,
        grade: 100,
        subjects: ["Math", "English", "JavaScript"]
    },
    {
        name: "Sara",
        age: 21,
        grade: 92,
        subjects: ["Math", "Database", "HTML"]
    },
    {
        name: "Omar",
        age: 20,
        grade: 78,
        subjects: ["Math", "CSS", "English"]
    },
    {
        name: "Laila",
        age: 22,
        grade: 95,
        subjects: ["JavaScript", "HTML", "CSS"]
    },
    {
        name: "Khaled",
        age: 21,
        grade: 88,
        subjects: ["Database", "Python", "English"]
    }
];

// 2. Destructuring

let { name, age, grade, subjects } = students[0];

console.log(name, age, grade, subjects);


// 3. Spread to add a new student

let newStudent = {
    name: "Mona",
    age: 20,
    grade: 90,
    subjects: ["Math", "HTML"]
};

let updatedStudents = [...students, newStudent];


// 4. Spread to update a student's grade

let updatedStudent = {
    ...students[0],
    grade: 95
};


// 5. Find student with highest grade

let highest = students.reduce((max, student) => {
    if (student.grade > max.grade) {
        return student;
    }
    return max;
});


// 6. Filter students who study Math

let mathStudents = students.filter(student =>
    student.subjects.includes("Math")
);



let average = students.reduce((sum, student) =>
    sum + student.grade, 0
) / students.length;



console.log("Students:");

students.forEach(student => {
    console.log(student.name + " (" + student.grade + ")");
});

console.log("Highest grade:",
    highest.name + " (" + highest.grade + ")"
);

console.log("Students with Math:",
    mathStudents.map(student => student.name)
);

console.log("Average grade:", average);