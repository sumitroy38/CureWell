# CureWell - Hospital Management Web Application

CureWell is a web application built for a hospital in Sydney to help manage doctors, specializations, and surgeries. The frontend is built with Angular and communicates with a separate ASP.NET Core Web API backend.

The live version of the app is hosted at:
https://sumitroy38.github.io/CureWell/

---

## What This App Does

The application allows hospital staff to:

- View all registered doctors and manage their details
- Add new doctors to the system
- Edit or remove existing doctor records
- View all medical specializations available at the hospital
- View surgeries scheduled for today
- Update the start and end time of a surgery

---

## Tech Stack

- Angular 21
- TypeScript
- Bootstrap 5
- Font Awesome 6
- Google Fonts (Poppins)
- Angular Router for navigation
- HttpClient for API communication

---

## Project Structure

```
src/
  app/
    components/
      view-doctor/         - Lists all doctors with edit and remove options
      add-doctor/          - Form to add a new doctor
      update-doctor/       - Form to update a doctor's name
      view-specialization/ - Lists all medical specializations
      view-todays-surgery/ - Lists surgeries scheduled for today
      update-surgery/      - Form to update surgery start and end time
    services/
      cure-well.ts         - Service that handles all API calls
    app.routes.ts          - Application routing configuration
    app.ts                 - Root component
```

---

## Features

- Background hospital video for a professional look
- In-app success and error alerts instead of browser popups
- Form validation with error messages
- Smooth hover effects and transitions
- Clean, minimal table design
- Responsive layout

---

## Getting Started Locally

Make sure you have Node.js and Angular CLI installed.

**Step 1 - Clone the repository:**
```
git clone https://github.com/sumitroy38/CureWell.git
cd CureWell
```

**Step 2 - Install dependencies:**
```
npm install
```

**Step 3 - Start the development server:**
```
ng serve
```

**Step 4 - Open in browser:**
```
http://localhost:4200
```

> Note: The app requires the CureWell API to be running locally for data to load. See the API repository for setup instructions.

---

## API Repository

The backend API for this project is available here:
https://github.com/sumitroy38/CureWellAPI

---

## API Endpoints Used

| Action | Method | Endpoint |
|---|---|---|
| Get all doctors | GET | /api/Home/GetDoctors |
| Get all specializations | GET | /api/Home/GetSpecializations |
| Get today's surgeries | GET | /api/Home/GetAllSurgeryTypeForToday |
| Add a doctor | POST | /api/Home/AddDoctor |
| Update doctor details | PUT | /api/Home/UpdateDoctorDetails |
| Update surgery time | PUT | /api/Home/UpdateSurgery |
| Delete a doctor | DELETE | /api/Home/DeleteDoctor/{id} |

---

## Running the Full Project

1. Set up the SQL Server database and run the API from the CureWellAPI repository
2. Accept the SSL certificate in your browser at `https://localhost:7288/api/Home/GetDoctors`
3. Run `ng serve` in this project
4. Open `http://localhost:4200`
