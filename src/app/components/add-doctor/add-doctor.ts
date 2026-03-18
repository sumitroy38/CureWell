import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CureWellService } from '../../services/cure-well';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-doctor',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-doctor.html',
  styleUrl: './add-doctor.css'
})
export class AddDoctorComponent {
  doctorName: string = '';
  loading: boolean = false;
  alertMsg: string = '';
  alertType: string = '';
  showAlert: boolean = false;

  constructor(private service: CureWellService, private router: Router) { }

  showAlertMsg(msg: string, type: string) {
    this.alertMsg = msg;
    this.alertType = type;
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

  addDoctor() {
    this.loading = true;
    let data = { doctorName: this.doctorName };
    this.service.addDoctor(data).subscribe({
      next: (data) => {
        this.loading = false;
        if (data == true) {
          this.showAlertMsg('Doctor successfully added!', 'success');
          this.doctorName = '';
        } else {
          this.showAlertMsg('Some error occurred!', 'error');
        }
        console.log('Add doctor completed');
      },
      error: (err) => {
        this.loading = false;
        this.showAlertMsg('Some error occurred!', 'error');
      }
    });
  }
}