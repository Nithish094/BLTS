import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table.html',
  styleUrls: ['./table.css']
})
export class TableComponent {
  employees: { id: number; name: string; role: string }[] = [
    { id: 1, name: 'Nithish', role: 'Developer' },
    { id: 2, name: 'Ravi', role: 'Designer' },
    { id: 3, name: 'Priya', role: 'Tester' }
  ];

  newEmployee: { id: number | null; name: string; role: string } = {
    id: null,
    name: '',
    role: ''
  };

  editIndex: number | null = null;
  errorMessage: string = '';

  addRecord() {
    this.errorMessage = '';

    // ✅ Ensure ID is a number always
    const newId = this.newEmployee.id !== null ? Number(this.newEmployee.id) : null;

    if (newId === null || !this.newEmployee.name.trim() || !this.newEmployee.role.trim()) {
      this.errorMessage = '⚠️ Please fill all fields before adding.';
      return;
    }

    // ✅ Check for duplicate ID
    const duplicate = this.employees.some(emp => emp.id === newId);
    if (duplicate) {
      this.errorMessage = `⚠️ Employee ID ${newId} already exists.`;
      return;
    }

    // ✅ Add record
    this.employees.push({
      id: newId,
      name: this.newEmployee.name.trim(),
      role: this.newEmployee.role.trim()
    });

    // reset form
    this.newEmployee = { id: null, name: '', role: '' };
  }

  editRecord(index: number) {
    this.editIndex = index;
  }

  saveRecord() {
    this.editIndex = null;
  }

  deleteRecord(index: number) {
    if (confirm(`Are you sure you want to delete ${this.employees[index].name}?`)) {
      this.employees.splice(index, 1);
    }
  }
}
