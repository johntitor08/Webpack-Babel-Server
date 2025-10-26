export class UI {
  constructor() {
    this.form = document.getElementById("employee-form");
    this.nameInput = document.getElementById("name");
    this.departmentInput = document.getElementById("department");
    this.salaryInput = document.getElementById("salary");
    this.tableBody = document.getElementById("employees");
    this.messageArea = document.getElementById("message-area");
  }

  getFormData() {
    return {
      name: this.nameInput.value,
      department: this.departmentInput.value,
      salary: this.salaryInput.value,
    };
  }

  clearForm() {
    this.form.reset();
  }

  showMessage(message, className) {
    // Clear previous messages
    this.messageArea.innerHTML = "";

    const div = document.createElement("div");
    div.className = `alert ${className} alert-dismissible fade show`;
    div.innerHTML = `
      ${message}
      <button type="button" class="close" data-dismiss="alert">
        <span>&times;</span>
      </button>
    `;

    this.messageArea.appendChild(div);

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (div.parentElement) {
        div.remove();
      }
    }, 5000);
  }

  fillForm(employee) {
    this.nameInput.value = employee.name || "";
    this.departmentInput.value = employee.department || "";
    this.salaryInput.value = employee.salary || "";
  }

  addEmployeeRow(employee) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${employee.id}</td>
      <td>${employee.name}</td>
      <td>${employee.department}</td>
      <td>${employee.salary} TL</td>
      <td>
        <button class="btn btn-primary btn-sm edit-btn" data-id="${employee.id}">
          <i class="fa fa-edit"></i> Düzenle
        </button>
        <button class="btn btn-danger btn-sm delete-btn" data-id="${employee.id}">
          <i class="fa fa-trash"></i> Sil
        </button>
      </td>
    `;
    this.tableBody.appendChild(row);
  }

  updateEmployeeRow(employee, row) {
    row.innerHTML = `
      <td>${employee.id}</td>
      <td>${employee.name}</td>
      <td>${employee.department}</td>
      <td>${employee.salary} TL</td>
      <td>
        <button class="btn btn-primary btn-sm edit-btn" data-id="${employee.id}">
          <i class="fa fa-edit"></i> Düzenle
        </button>
        <button class="btn btn-danger btn-sm delete-btn" data-id="${employee.id}">
          <i class="fa fa-trash"></i> Sil
        </button>
      </td>
    `;
  }

  clearTable() {
    this.tableBody.innerHTML = "";
  }

  bindSubmitButton(callback) {
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = this.getFormData();

      if (formData.name && formData.department && formData.salary) {
        callback(formData);
        this.clearForm();
      } else {
        this.showMessage("Lütfen tüm alanları doldurun!", "alert-danger");
      }
    });
  }

  bindEditButton(callback) {
    this.tableBody.addEventListener("click", (e) => {
      if (e.target.closest(".edit-btn")) {
        const button = e.target.closest(".edit-btn");
        const row = button.closest("tr");
        const id = parseInt(button.getAttribute("data-id"));
        const name = row.children[1].textContent;
        const department = row.children[2].textContent;
        const salary = parseInt(row.children[3].textContent);

        callback({ id, name, department, salary }, row);
      }
    });
  }

  bindDeleteButton(callback) {
    this.tableBody.addEventListener("click", (e) => {
      if (e.target.closest(".delete-btn")) {
        const button = e.target.closest(".delete-btn");
        const id = parseInt(button.getAttribute("data-id"));
        callback(id);
      }
    });
  }
}
