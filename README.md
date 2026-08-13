# Smartcare Healthcare Appointment System

## Project Overview
Smartcare Healthcare Appointment System is a web-based application developed to manage healthcare appointments efficiently. The system allows patients to manage their details, doctors to be maintained, and appointments to be organized through a simple and user-friendly interface.

The project uses React.js for frontend development and Spring Boot for backend development with MySQL as the database.

---

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Vite

### Backend
- Java
- Spring Boot
- REST API
- Maven

### Database
- MySQL

### API Testing
- Postman

---

## Features

### Patient Management
- Add patient details
- View patient records
- Store patient information in MySQL database

### Doctor Management
- Maintain doctor information
- Manage doctor details

### Appointment Management
- Create and manage appointments
- Connect patients and doctors

---

## Project Structure
│
├── frontend
│ ├── src
│ ├── public
│ └── package.json
│
└── backend
├── src
├── pom.xml
└── application.properties

---

## Backend APIs

### Patient API

- GET `/api/patients` - View all patients
- POST `/api/patients` - Add patient details
- PUT `/api/patients/{id}` - Update patient details
- DELETE `/api/patients/{id}` - Delete patient details

---

## API Testing

- REST APIs were tested using Postman.
- API responses were verified.
- Data storage was checked using MySQL Workbench.

---

## How to Run

### Backend

Run Spring Boot application:
mvn spring-boot:run


Backend runs on:


http://localhost:8080


### Frontend

Install dependencies:


npm install


Run React application:


npm run dev


Frontend runs on:


http://localhost:5173


---

## Database

Database: MySQL

Tables:
- Patient
- Doctor
- Appointment
