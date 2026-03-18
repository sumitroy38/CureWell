import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CureWellService {

  baseUrl = 'https://localhost:7288/api/Home';

  constructor(private http: HttpClient) { }

  getDoctors(): Observable<any> {
    return this.http.get(`${this.baseUrl}/GetDoctors`).pipe(catchError(this.errorHandler));
  }

  getAllSpecializations(): Observable<any> {
    return this.http.get(`${this.baseUrl}/GetSpecializations`).pipe(catchError(this.errorHandler));
  }

  getSurgeriesForToday(): Observable<any> {
    return this.http.get(`${this.baseUrl}/GetAllSurgeryTypeForToday`).pipe(catchError(this.errorHandler));
  }

  addDoctor(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/AddDoctor`, data).pipe(catchError(this.errorHandler));
  }

  editDoctorDetails(data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/UpdateDoctorDetails`, data).pipe(catchError(this.errorHandler));
  }

  editSurgery(data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/UpdateSurgery`, data).pipe(catchError(this.errorHandler));
  }

  deleteDoctor(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/DeleteDoctor/${id}`).pipe(catchError(this.errorHandler));
  }

  errorHandler(error: any) {
    return throwError(() => error);
  }
}