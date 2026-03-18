import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CureWellService } from '../../services/cure-well';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-todays-surgery',
  imports: [CommonModule],
  templateUrl: './view-todays-surgery.html',
  styleUrl: './view-todays-surgery.css'
})
export class ViewTodaysSurgeryComponent {
  surgeryList: any = null;
  loading: boolean = false;
  alertMsg: string = '';
  alertType: string = '';
  showAlert: boolean = false;

  constructor(private service: CureWellService, private router: Router) { }

  ngOnInit() {
    this.getTodaySurgery();
  }

  showAlertMsg(msg: string, type: string) {
    this.alertMsg = msg;
    this.alertType = type;
    this.showAlert = true;
    setTimeout(() => this.showAlert = false, 3000);
  }

  getTodaySurgery() {
    this.loading = true;
    this.service.getSurgeriesForToday().subscribe({
      next: (data) => {
        this.surgeryList = data;
        this.loading = false;
        console.log('Today\'s Surgery Fetched Successfully');
      },
      error: (err) => {
        this.surgeryList = null;
        this.loading = false;
        this.showAlertMsg('Failed to fetch surgeries!', 'error');
      }
    });
  }

  editSurgery(surgeryId: number, surgeryCategory: string, surgeryDate: string, startTime: number, endTime: number, doctorId: number) {
    this.router.navigate(['/update-surgery', surgeryId, surgeryCategory, surgeryDate, startTime, endTime, doctorId]);
  }
}