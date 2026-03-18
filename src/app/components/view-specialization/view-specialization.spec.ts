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
export class ViewSpecializationComponent {
  specializationList: any = null;
  errorMsg: string = '';
  showMsgDiv: boolean = false;

  constructor(private service: CureWellService, private router: Router) { }

  ngOnInit() {
    this.getSpecialization();
  }

  getSpecialization() {
    this.service.getAllSpecializations().subscribe({
      next: (data) => {
        this.specializationList = data;
        this.showMsgDiv = false;
        console.log('Specialization Fetched Successfully');
      },
      error: (err) => {
        this.specializationList = null;
        this.errorMsg = err;
        this.showMsgDiv = true;
      }
    });
  }

  viewDoctors(code: string) {
    this.router.navigate(['/view-doctor']);
  }
}