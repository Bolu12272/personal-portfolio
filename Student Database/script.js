
// Get HTML elements
const studentForm = document.getElementById("add-student-form");
const studentName = document.getElementById("student-name");
const studentId = document.getElementById("student-id");
const department = document.getElementById("department");
const level = document.getElementById("level");
const email = document.getElementById("email");

const tableBody = document.getElementById("students-table-body");
const searchInput = document.getElementById("search-student");
const departmentFilter = document.getElementById("filter-department");
const levelFilter = document.getElementById("filter-level");

const totalStudents = document.getElementById("total-students");
const newStudents = document.getElementById("new-students");
const departmentsCount = document.getElementById("departments");

// Load saved students or create sample records
let students = JSON.parse(localStorage.getItem("students")) || [
    {
        name: "Ada Johnson",
        id: "ST001",
        department: "Computer Science",
        level: "300",
        email: "ada@gmail.com",
        createdAt: new Date().toISOString()
    },
    {
        name: "David James",
        id: "ST002",
        department: "Accounting",
        level: "200",
        email: "david@gmail.com",
        createdAt: new Date().toISOString()
    },
    {
        name: "Grace Williams",
        id: "ST003",
        department: "Economics",
        level: "400",
        email: "grace@gmail.com",
        createdAt: new Date().toISOString()
    }
];

let editingId = null;

// Save students in browser storage
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display student records
function displayStudents(records = students) {
    tableBody.innerHTML = "";

    if (records.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6">No students found.</td>
            </tr>
        `;
        return;
    }

    records.forEach(student => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.department}</td>
            <td>${student.level}</td>
            <td>${student.email}</td>
            <td>
                <button type="button" class="edit-btn"
                    data-id="${student.id}">Edit</button>
                <button type="button" class="delete-btn"
                    data-id="${student.id}">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

// Update dashboard statistics
function updateDashboard() {
    totalStudents.textContent = students.length;

    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);

    const recentStudents = students.filter(student =>
        student.createdAt &&
        new Date(student.createdAt).getTime() >= thirtyDaysAgo
    );

    newStudents.textContent = recentStudents.length;

    const uniqueDepartments = new Set(
        students.map(student => student.department)
    );

    departmentsCount.textContent = uniqueDepartments.size;
}

// Register or update a student
studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: studentName.value.trim(),
        id: studentId.value.trim(),
        department: department.value,
        level: level.value,
        email: email.value.trim(),
        createdAt: new Date().toISOString()
    };

    if (editingId) {
        const existingStudent = students.find(s => s.id === editingId);

        if (existingStudent) {
            student.createdAt = existingStudent.createdAt;
        }

        students = students.map(s =>
            s.id === editingId ? student : s
        );

        editingId = null;
        studentForm.querySelector('button[type="submit"]').textContent =
            "Register Student";

        alert("Student updated successfully!");
    } else {
        const alreadyExists = students.some(s => s.id === student.id);

        if (alreadyExists) {
            alert("This Student ID already exists!");
            return;
        }

        students.push(student);
        alert("Student registered successfully!");
    }

    saveStudents();
    displayStudents();
    updateDashboard();
    studentForm.reset();
});

// Edit and delete student records
tableBody.addEventListener("click", function(event) {
    const id = event.target.dataset.id;

    if (!id) return;

    if (event.target.classList.contains("delete-btn")) {
        if (confirm("Are you sure you want to delete this student?")) {
            students = students.filter(student => student.id !== id);

            saveStudents();
            displayStudents();
            updateDashboard();
        }
    }

    if (event.target.classList.contains("edit-btn")) {
        const student = students.find(s => s.id === id);

        if (!student) return;

        studentName.value = student.name;
        studentId.value = student.id;
        department.value = student.department;
        level.value = student.level;
        email.value = student.email;

        editingId = id;

        studentForm.querySelector('button[type="submit"]').textContent =
            "Update Student";

        document.getElementById("add-student").scrollIntoView({
            behavior: "smooth"
        });
    }
});

// Search and filter students
function applyFilters() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedDepartment = departmentFilter.value;
    const selectedLevel = levelFilter.value;

    const filteredStudents = students.filter(student => {
        const matchesSearch =
            student.name.toLowerCase().includes(searchValue) ||
            student.id.toLowerCase().includes(searchValue);

        const matchesDepartment =
            !selectedDepartment ||
            student.department === selectedDepartment;

        const matchesLevel =
            !selectedLevel ||
            student.level === selectedLevel;

        return matchesSearch && matchesDepartment && matchesLevel;
    });

    displayStudents(filteredStudents);
}

// Search as you type
searchInput.addEventListener("input", applyFilters);

// Department filter
departmentFilter.addEventListener("change", applyFilters);

// Level filter
levelFilter.addEventListener("change", applyFilters);

// Apply Filters button
document.getElementById("filter-button")
    .addEventListener("click", applyFilters);

// Display students when the page loads
saveStudents();
displayStudents();
updateDashboard();