import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CureWellService } from '../../services/cure-well';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-doctor',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-doctor.html',
  styleUrl: './update-doctor.css'
})
export class UpdateDoctorComponent {
  doctorId: number = 0;
  doctorName: string = '';
  loading: boolean = false;
  alertMsg: string = '';
  alertType: string = '';
  showAlert: boolean = false;

  constructor(private service: CureWellService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit() {
    this.doctorId = this.route.snapshot.params['id'];
    this.doctorName = this.route.snapshot.params['name'];
  }

  showAlertMsg(msg: string, type: string) {
    this.alertMsg = msg;
    this.alertType = type;
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

  editDoctorDetails() {
    this.loading = true;
    let data = { doctorID: this.doctorId, doctorName: this.doctorName };
    this.service.editDoctorDetails(data).subscribe({
      next: (data) => {
        this.loading = false;
        if (data == true) {
          this.showAlertMsg("Doctor's name updated successfully!", 'success');
          setTimeout(() => this.router.navigate(['/view-doctor']), 1500);
        } else {
          this.showAlertMsg("Doctor's name could not be updated!", 'error');
          setTimeout(() => this.router.navigate(['/view-doctor']), 1500);
        }
        console.log('Updated doctor details successfully.');
      },
      error: (err) => {
        this.loading = false;
        this.showAlertMsg('Some error occurred!', 'error');
        setTimeout(() => this.router.navigate(['/view-doctor']), 1500);
      }
    });
  }
}