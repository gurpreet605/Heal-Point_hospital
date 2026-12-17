

# Hospital Management System - Full Stack Project

This project is a comprehensive **Hospital Management System** featuring a responsive design for both administrators and patients. It includes a backend service and two separate frontend implementations for managing hospital operations and patient interactions.

## Features

### [Admin Panel:](https://lifecare-administration.netlify.app)
- **Doctor Management**: Register and manage doctor profiles.
- **Admin Management**: Add new administrators.
- **Appointment Management**: View, approve, or reject patient appointments.
- **Patient Messages**: Read and respond to patient messages.

### [Patient Portal:](https://lifecare-hospitals.netlify.app)
- **Registration and Login**: Patients can register and log in.
- **Appointment Booking**: Schedule appointments with doctors, including patient details and date.
- **Message Sending**: Send messages to the admin.
- **Hospital Information**: Learn about Life Care Hospital.

## Project Structure

The project is organized into the following main folders:

- **Backend**: Contains the server-side code for handling API requests, authentication, and database interactions.
- **Frontend-Admin**: The responsive frontend for hospital administrators.
- **Frontend-Patient**: The responsive frontend for patients.

### Backend
The backend is built using Node.js and Express, and it includes:
- **Dependencies**: `bcrypt`, `cloudinary`, `cookie-parser`, `cors`, `dotenv`, `express`, `express-fileupload`, `jsonwebtoken`, `mongoose`, `validator`.
- **Features**: Error handling, input validation, token generation, and user schemas.

### Frontend - Admin
The admin panel is built with React.js and provides a responsive interface for managing hospital operations.

### Frontend - Patient
The patient portal is also built with React.js, offering a responsive design for patient interactions.

## Technologies Used

- **Frontend**: React.js, Bootstrap, Axios
- **Backend**: Node.js, Express, MongoDB, JWT, Bcrypt
- **Other**: Cloudinary for image uploads, dotenv for environment variables, cookie-parser for handling cookies.

