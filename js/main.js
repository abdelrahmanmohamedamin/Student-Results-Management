let studentsList = [];

let nameInput = document.getElementById("studentName");
let subject1 = document.getElementById("subject1");
let subject2 = document.getElementById("subject2");
let subject3 = document.getElementById("subject3");
let attendance = document.getElementById("attendance");

let addBtn = document.getElementById("addStudentBtn");
let errorBox = document.getElementById("errorBox");
let studentsDiv = document.getElementById("studentsList");

let mercyBtn = document.getElementById("mercyBtn");
let reportBox = document.getElementById("reportBox");


addBtn.addEventListener("click", function () {

    try {

        errorBox.innerHTML = "";

        if (nameInput.value == "") {
            throw new Error("Enter student name");
        }

        let student = new Student(
            nameInput.value,
            subject1.value,
            subject2.value,
            subject3.value,
            attendance.value
        );

        studentsList.push(student);

        showStudents();

        nameInput.value = "";
        subject1.value = "";
        subject2.value = "";
        subject3.value = "";
        attendance.value = "";

    } catch (error) {

        errorBox.innerHTML = error.message;

    }

});


function showStudents() {

    studentsDiv.innerHTML = "";

    for (let i = 0; i < studentsList.length; i++) {

        studentsDiv.innerHTML += `
            <p>
                ${studentsList[i].name}
                - Average: ${studentsList[i].average}
            </p>
        `;

    }

}


mercyBtn.addEventListener("click", function () {

    let students = studentsList.filter(function (student) {
        return student.average >= 40 && student.average <= 49;
    });

    let newStudents = students.map(function (student) {
        return {
            name: student.name,
            average: student.average + 5
        };
    });

    let total = newStudents.reduce(function (sum, student) {
        return sum + student.average;
    }, 0);

    let average = 0;

    if (newStudents.length > 0) {
        average = total / newStudents.length;
    }

    if (newStudents.length == 0) {

        reportBox.innerHTML = "No students need mercy committee";

    } else {

        reportBox.innerHTML = `
            <h4>Mercy Committee Report</h4>
            <p>Number of Students: ${newStudents.length}</p>
            <p>Average: ${average.toFixed(2)}</p>
        `;

        for (let i = 0; i < newStudents.length; i++) {
            reportBox.innerHTML += `<p>${newStudents[i].name}</p>`;
        }

    }

});


class Student {

   
    #name;
    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        this.#name = name;

        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;

    }

   
    set subject1(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("Subject 1 must be between 0 and 100");
        }

        this.#subject1 = Number(value);
    }

    set subject2(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("Subject 2 must be between 0 and 100");
        }

        this.#subject2 = Number(value);
    }

    set subject3(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("Subject 3 must be between 0 and 100");
        }

        this.#subject3 = Number(value);
    }

    set attendance(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("Attendance must be between 0 and 100");
        }

        this.#attendance = Number(value);
    }

   
    get name() {
        return this.#name;
    }

    get average() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }

}
