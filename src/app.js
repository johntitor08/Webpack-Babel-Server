export class EmployeeManager {
  constructor() {
    this.employees = [];
    this.currentEditId = null;
    this.initializeElements();
    this.bindEvents();
    this.loadEmployees();
  }

  initializeElements() {
    // Form elementleri
    this.form = document.getElementById("employee-form");
    this.nameInput = document.getElementById("name");
    this.departmentInput = document.getElementById("department");
    this.salaryInput = document.getElementById("salary");

    // Butonlar
    this.updateBtn = document.getElementById("update-btn");
    this.cancelBtn = document.getElementById("cancel-btn");
    this.deleteAllBtn = document.getElementById("delete-all-btn");

    // Tablo ve mesaj alanı
    this.employeesTbody = document.getElementById("employees-tbody");
    this.messageArea = document.getElementById("message-area");
    this.emptyMessage = document.getElementById("empty-message");

    console.log("Elementler başarıyla yüklendi:", {
      form: !!this.form,
      inputs: {
        name: !!this.nameInput,
        department: !!this.departmentInput,
        salary: !!this.salaryInput,
      },
      buttons: {
        update: !!this.updateBtn,
        cancel: !!this.cancelBtn,
        deleteAll: !!this.deleteAllBtn,
      },
      table: !!this.employeesTbody,
    });
  }

  bindEvents() {
    console.log("Event listenerlar bağlanıyor...");

    // Form submit eventi
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleFormSubmit();
    });

    // Güncelle butonu
    this.updateBtn.addEventListener("click", () => {
      this.handleUpdate();
    });

    // İptal butonu
    this.cancelBtn.addEventListener("click", () => {
      this.cancelEdit();
    });

    // Tümünü sil butonu
    this.deleteAllBtn.addEventListener("click", () => {
      this.handleDeleteAll();
    });

    console.log("Event listenerlar başarıyla bağlandı");
  }

  handleFormSubmit() {
    console.log("Form submit edildi");

    const formData = this.getFormData();

    if (!this.validateForm(formData)) {
      this.showMessage("Lütfen tüm alanları doldurun!", "danger");
      return;
    }

    if (this.currentEditId) {
      this.updateEmployee();
    } else {
      this.addEmployee();
    }
  }

  getFormData() {
    return {
      name: this.nameInput.value.trim(),
      department: this.departmentInput.value.trim(),
      salary: this.salaryInput.value.trim(),
    };
  }

  validateForm(data) {
    return data.name && data.department && data.salary;
  }

  addEmployee() {
    const formData = this.getFormData();

    const newEmployee = {
      id: Date.now(), // Basit ID oluşturma
      name: formData.name,
      department: formData.department,
      salary: parseFloat(formData.salary),
    };

    console.log("Yeni çalışan eklenecek:", newEmployee);

    this.employees.push(newEmployee);
    this.addEmployeeToTable(newEmployee);
    this.showMessage("Çalışan başarıyla eklendi!", "success");
    this.clearForm();
    this.updateEmptyMessage();
  }

  addEmployeeToTable(employee) {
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

    // Edit butonu eventi
    row.querySelector(".edit-btn").addEventListener("click", (e) => {
      const id = parseInt(
        e.target.closest(".edit-btn").getAttribute("data-id")
      );
      this.editEmployee(id);
    });

    // Delete butonu eventi
    row.querySelector(".delete-btn").addEventListener("click", (e) => {
      const id = parseInt(
        e.target.closest(".delete-btn").getAttribute("data-id")
      );
      this.deleteEmployee(id);
    });

    this.employeesTbody.appendChild(row);
  }

  editEmployee(id) {
    console.log("Düzenleme modu:", id);

    const employee = this.employees.find((emp) => emp.id === id);
    if (employee) {
      this.nameInput.value = employee.name;
      this.departmentInput.value = employee.department;
      this.salaryInput.value = employee.salary;
      this.currentEditId = id;

      this.showEditMode();
      this.showMessage("Çalışan düzenleme modundasınız", "info");
    }
  }

  handleUpdate() {
    if (!this.currentEditId) return;

    const formData = this.getFormData();

    if (!this.validateForm(formData)) {
      this.showMessage("Lütfen tüm alanları doldurun!", "danger");
      return;
    }

    this.updateEmployee();
  }

  updateEmployee() {
    const formData = this.getFormData();
    const index = this.employees.findIndex(
      (emp) => emp.id === this.currentEditId
    );

    if (index !== -1) {
      this.employees[index] = {
        ...this.employees[index],
        name: formData.name,
        department: formData.department,
        salary: parseFloat(formData.salary),
      };

      this.refreshTable();
      this.showMessage("Çalışan başarıyla güncellendi!", "success");
      this.cancelEdit();
    }
  }

  deleteEmployee(id) {
    if (!confirm("Bu çalışanı silmek istediğinizden emin misiniz?")) {
      return;
    }

    this.employees = this.employees.filter((emp) => emp.id !== id);
    this.refreshTable();
    this.showMessage("Çalışan başarıyla silindi!", "warning");
    this.updateEmptyMessage();
  }

  handleDeleteAll() {
    if (
      !confirm(
        "TÜM çalışanları silmek istediğinizden emin misiniz? Bu işlem geri alınamaz!"
      )
    ) {
      return;
    }

    this.employees = [];
    this.refreshTable();
    this.showMessage("Tüm çalışanlar silindi!", "danger");
    this.updateEmptyMessage();
  }

  refreshTable() {
    this.employeesTbody.innerHTML = "";
    this.employees.forEach((employee) => {
      this.addEmployeeToTable(employee);
    });
  }

  showEditMode() {
    this.updateBtn.classList.remove("hidden");
    this.cancelBtn.classList.remove("hidden");
    this.form.querySelector('button[type="submit"]').classList.add("hidden");
  }

  cancelEdit() {
    this.currentEditId = null;
    this.clearForm();
    this.updateBtn.classList.add("hidden");
    this.cancelBtn.classList.add("hidden");
    this.form.querySelector('button[type="submit"]').classList.remove("hidden");
  }

  clearForm() {
    this.form.reset();
  }

  showMessage(message, type) {
    this.messageArea.innerHTML = `
            <div class="alert alert-${type} alert-dismissible fade show">
                ${message}
                <button type="button" class="close" data-dismiss="alert">
                    <span>&times;</span>
                </button>
            </div>
        `;

    // 5 saniye sonra mesajı otomatik kaldır
    setTimeout(() => {
      if (this.messageArea.innerHTML) {
        this.messageArea.innerHTML = "";
      }
    }, 5000);
  }

  updateEmptyMessage() {
    if (this.employees.length === 0) {
      this.emptyMessage.classList.remove("hidden");
    } else {
      this.emptyMessage.classList.add("hidden");
    }
  }

  loadEmployees() {
    // Örnek veri - normalde API'den gelmeli
    this.employees = [
      {
        id: 1,
        name: "Mustafa Murat Coşkun",
        department: "Bilişim",
        salary: 4000,
      },
      { id: 2, name: "Ahmet Yılmaz", department: "Pazarlama", salary: 3500 },
      {
        id: 3,
        name: "Ayşe Demir",
        department: "İnsan Kaynakları",
        salary: 4500,
      },
    ];

    this.refreshTable();
    this.updateEmptyMessage();
    console.log("Örnek çalışanlar yüklendi:", this.employees);
  }
}
