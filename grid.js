const form = document.getElementById("form");
const list = document.getElementById("list");
const count = document.getElementById("count");
const message = document.getElementById("message");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

let students = [];

function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "message " + type;
}

function render() {
  list.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    const row = document.createElement("tr");

    const values = [
      i + 1,
      students[i].name,
      students[i].matric,
      students[i].email,
      students[i].level
    ];

    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.index = i;
    actionCell.appendChild(deleteBtn);
    row.appendChild(actionCell);

    list.appendChild(row);
  }

  count.textContent = "Registered students: " + students.length;
}

function addStudents(...newStudents) {
  students = [...students, ...newStudents];
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const student = {
    name: document.getElementById("name").value.trim(),
    matric: document.getElementById("matric").value.trim(),
    email: document.getElementById("email").value.trim(),
    level: document.getElementById("level").value,
    password: password.value
  };

  if (student.password.length < 6) {
    showMessage(message, "Password must be at least 6 characters.", "error");
    return;
  }

  if (student.password !== confirmPassword.value) {
    showMessage(message, "Passwords do not match.", "error");
    return;
  }

  const exists = students.some(
    (s) => s.matric.toLowerCase() === student.matric.toLowerCase()
  );
  if (exists) {
    showMessage(message, "This matric number is already registered.", "error");
    return;
  }

  addStudents(student);
  showMessage(message, "Student registered successfully.", "success");
  form.reset();
});

list.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const index = Number(e.target.dataset.index);
    students = students.filter((student, i) => i !== index);
    render();
  }
});
