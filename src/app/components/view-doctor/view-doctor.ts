import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CureWellService } from '../../services/cure-well';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-doctor',
  imports: [CommonModule],
  templateUrl: './view-doctor.html',
  styleUrl: './view-doctor.css'
})
export class ViewDoctorComponent {
  doctorList: any = null;
  loading: boolean = false;
  alertMsg: string = '';
  alertType: string = '';
  showAlert: boolean = false;

  constructor(private service: CureWellService, private router: Router) { }

  ngOnInit() {
    this.getDoctor();
  }

  showAlertMsg(msg: string, type: string) {
    this.alertMsg = msg;
    this.alertType = type;
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

 getDoctor() {
    this.loading = true;
    this.service.getDoctors().subscribe({
      next: (data) => {
        this.doctorList = data;
        this.loading = false;
        console.log('Doctors Fetched Successfully');
      },
      error: (err) => {
        this.doctorList = null;
        this.loading = false;
        this.showAlertMsg('Failed to fetch doctors!', 'error');
      }
    });
  }

  editDoctorDetails(id: number, name: string) {
    this.router.navigate(['/update-doctor', id, name]);
  }

  removeDoctor(id: number, name: string) {
    this.loading = true;
    this.service.deleteDoctor(id).subscribe({
      next: (data) => {
        this.loading = false;
        if (data == true) {
          this.showAlertMsg('Doctor deleted successfully!', 'success');
        } else {
          this.showAlertMsg(name + ' could not be deleted!', 'error');
        }
        this.getDoctor();
      },
      error: (err) => {
        this.loading = false;
        this.showAlertMsg('Some error occurred!', 'error');
      }
    });
  }
}