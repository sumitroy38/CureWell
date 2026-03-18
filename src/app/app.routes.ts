import { Routes } from '@angular/router';
import { ViewDoctorComponent } from './components/view-doctor/view-doctor';
import { AddDoctorComponent } from './components/add-doctor/add-doctor';
import { UpdateDoctorComponent } from './components/update-doctor/update-doctor';
import { ViewSpecialization } from './components/view-specialization/view-specialization';
import { ViewTodaysSurgeryComponent } from './components/view-todays-surgery/view-todays-surgery';
import { UpdateSurgeryComponent } from './components/update-surgery/update-surgery';

export const routes: Routes = [
    { path: '', redirectTo: 'view-doctor', pathMatch: 'full' },
    { path: 'view-doctor', component: ViewDoctorComponent },
    { path: 'add-doctor', component: AddDoctorComponent },
    { path: 'update-doctor/:id/:name', component: UpdateDoctorComponent },
    { path: 'view-specialization', component: ViewSpecialization },
    { path: 'view-todays-surgery', component: ViewTodaysSurgeryComponent },
    { path: 'update-surgery/:surgeryId/:surgeryCategory/:surgeryDate/:startTime/:endTime/:doctorId', component: UpdateSurgeryComponent }
];