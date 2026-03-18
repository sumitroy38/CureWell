import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CureWellService } from '../../services/cure-well';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-surgery',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-surgery.html',
  styleUrl: './update-surgery.css'
})
export class UpdateSurgeryComponent {
  surgeryId: number = 0;
  surgeryCategory: string = '';
  surgeryDate: string = '';
  startTime: number = 0;
  endTime: number = 0;
  doctorId: number = 0;
  loading: boolean = false;
  alertMsg: string = '';
  alertType: string = '';
  showAlert: boolean = false;

  constructor(private service: CureWellService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit() {
    this.surgeryId = this.route.snapshot.params['surgeryId'];
    this.surgeryCategory = this.route.snapshot.params['surgeryCategory'];
    this.surgeryDate = this.route.snapshot.params['surgeryDate'];
    this.startTime = this.route.snapshot.params['startTime'];
    this.endTime = this.route.snapshot.params['endTime'];
    this.doctorId = this.route.snapshot.params['doctorId'];
  }

  showAlertMsg(msg: string, type: string) {
    this.alertMsg = msg;
    this.alertType = type;
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

  editSurgery() {
    this.loading = true;
    let data = {
      surgeryID: this.surgeryId,
      doctorID: this.doctorId,
      surgeryDate: this.surgeryDate,
      startTime: this.startTime,
      endTime: this.endTime,
      surgeryCategory: this.surgeryCategory
    };
    this.service.editSurgery(data).subscribe({
      next: (data) => {
        this.loading = false;
        if (data == true) {
          this.showAlertMsg('Surgery details updated successfully!', 'success');
          setTimeout(() => this.router.navigate(['/view-todays-surgery']), 1500);
        } else {
          this.showAlertMsg('Surgery details could not be updated!', 'error');
          setTimeout(() => this.router.navigate(['/view-todays-surgery']), 1500);
        }
        console.log('Updated surgery details successfully.');
      },
      error: (err) => {
        this.loading = false;
        this.showAlertMsg('Some error occurred!', 'error');
        setTimeout(() => this.router.navigate(['/view-todays-surgery']), 1500);
      }
    });
  }
}