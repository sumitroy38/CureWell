import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CureWellService } from '../../services/cure-well';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-specialization',
  imports: [CommonModule],
  templateUrl: './view-specialization.html',
  styleUrl: './view-specialization.css'
})
export class ViewSpecialization {
  specializationList: any = null;
  loading: boolean = false;
  alertMsg: string = '';
  alertType: string = '';
  showAlert: boolean = false;

  constructor(private service: CureWellService, private router: Router) { }

  ngOnInit() {
    this.getSpecialization();
  }

  showAlertMsg(msg: string, type: string) {
    this.alertMsg = msg;
    this.alertType = type;
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

  getSpecialization() {
    this.loading = true;
    this.service.getAllSpecializations().subscribe({
      next: (data) => {
        this.specializationList = data;
        this.loading = false;
        console.log('Specialization Fetched Successfully');
      },
      error: (err) => {
        this.specializationList = null;
        this.loading = false;
        this.showAlertMsg('Failed to fetch specializations!', 'error');
      }
    });
  }

  viewDoctors(code: string) {
    this.router.navigate(['/view-doctor']);
  }
}