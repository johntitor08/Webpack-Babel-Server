import { Request } from "./requests";

const form = document.getElementById("employee-form");
const nameInput = document.getElementById("name");
const departmentInput = document.getElementById("department");
const salaryInput = document.getElementById("salary");
const employeeList = document.getElementById("employees");
const updateEmployeeButton = document.getElementById("update");

// Use a mock API or change to actual employees API
const apiUrl = "https://jsonplaceholder.typicode.com/users"; // Example API
const request = new Request(apiUrl);

let employees = [];
let currentEditId = null;

// Initialize UI
function initializeApp() {
  loadEmployees();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    await addEmployee();
  });

  updateEmployeeButton.addEventListener("click", async () => {
    await updateEmployee();
  });

  document.getElementById("delete").addEventListener("click", async () => {
    await deleteAllEmployees();
  });
}

async function loadEmployees() {
  try {
    const data = await request.get();
    employees = Array.isArray(data) ? data : data.users || [];

    employeeList.innerHTML = "";
    employees.forEach((employee) => {
      const li = createEmployeeElement(employee);
      employeeList.appendChild(li);
    });
  } catch (error) {
    const errorMessage = document.createElement("p");
    errorMessage.textContent = "Failed to load employee data.";
    employeeList.appendChild(errorMessage);
    console.error("Error fetching employee data:", error);
  }
}

function createEmployeeElement(employee) {
  const li = document.createElement("li");
  li.innerHTML = `
    ${employee.name} - ${employee.department || "N/A"} - $${
    employee.salary || "N/A"
  }
    <button class="edit-btn" data-id="${employee.id}">Edit</button>
    <button class="delete-btn" data-id="${employee.id}">Delete</button>
  `;

  // Add event listeners for edit and delete buttons
  li.querySelector(".edit-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    editEmployee(employee.id);
  });

  li.querySelector(".delete-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    deleteEmployee(employee.id);
  });

  return li;
}

async function addEmployee() {
  const name = nameInput.value;
  const department = departmentInput.value;
  const salary = salaryInput.value;

  if (!name || !department || !salary) {
    alert("Please fill in all fields.");
    return;
  }

  const newEmployee = {
    name,
    department,
    salary: parseInt(salary),
    id: Date.now(), // Temporary ID for mock data
  };

  try {
    // For mock API, we'll just add to local array
    employees.push(newEmployee);
    const li = createEmployeeElement(newEmployee);
    employeeList.appendChild(li);
    form.reset();

    // If using real API:
    // const response = await request.post(newEmployee);
    // employees.push(response);
    // const li = createEmployeeElement(response);
    // employeeList.appendChild(li);
    // form.reset();
  } catch (error) {
    console.error("Error adding employee:", error);
    alert("Failed to add employee");
  }
}

function editEmployee(id) {
  const employee = employees.find((emp) => emp.id === id);
  if (employee) {
    nameInput.value = employee.name;
    departmentInput.value = employee.department || "";
    salaryInput.value = employee.salary || "";
    currentEditId = id;

    // Scroll to form
    form.scrollIntoView({ behavior: "smooth" });
  }
}

async function updateEmployee() {
  if (!currentEditId) {
    alert("Please select an employee to edit first");
    return;
  }

  const name = nameInput.value;
  const department = departmentInput.value;
  const salary = salaryInput.value;

  if (!name || !department || !salary) {
    alert("Please fill in all fields.");
    return;
  }

  const updatedEmployee = {
    name,
    department,
    salary: parseInt(salary),
  };

  try {
    // Update locally
    const index = employees.findIndex((emp) => emp.id === currentEditId);
    if (index !== -1) {
      employees[index] = { ...employees[index], ...updatedEmployee };

      // Refresh the list
      employeeList.innerHTML = "";
      employees.forEach((employee) => {
        const li = createEmployeeElement(employee);
        employeeList.appendChild(li);
      });

      form.reset();
      currentEditId = null;
    }

    // If using real API:
    // const response = await request.put(currentEditId, updatedEmployee);
    // Update local array and refresh UI
  } catch (error) {
    console.error("Error updating employee:", error);
    alert("Failed to update employee");
  }
}

async function deleteEmployee(id) {
  if (!confirm("Are you sure you want to delete this employee?")) {
    return;
  }

  try {
    // Remove locally
    employees = employees.filter((emp) => emp.id !== id);

    // Refresh the list
    employeeList.innerHTML = "";
    employees.forEach((employee) => {
      const li = createEmployeeElement(employee);
      employeeList.appendChild(li);
    });

    // If using real API:
    // await request.delete(id);
    // Then update local array and refresh UI
  } catch (error) {
    console.error("Error deleting employee:", error);
    alert("Failed to delete employee");
  }
}

async function deleteAllEmployees() {
  if (!confirm("Are you sure you want to delete ALL employees?")) {
    return;
  }

  try {
    employees = [];
    employeeList.innerHTML = "";
    alert("All employees deleted successfully.");
  } catch (error) {
    console.error("Error deleting employees:", error);
    alert("Failed to delete employees");
  }
}

// Initialize the application
initializeApp();
