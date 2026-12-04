# Marriage Hall Booking Management System

A web-based application developed using Spring Boot and MySQL to manage marriage hall bookings efficiently.

## Features

- Add new hall bookings
- View all bookings
- Update existing bookings
- Delete bookings
- Search booking details by ID
- Show the next booking ID on the new booking form
- Filter bookings by event date range
- Filter bookings by minimum hall capacity
- Filter bookings by booking status
- Prevent duplicate bookings for the same hall and date
- Validate booking details
- Responsive user interface

## Technologies Used

- Java
- Spring Boot
- Spring MVC
- Spring Data JPA
- MySQL
- HTML
- CSS
- JavaScript
- Bootstrap 5
- Maven

## Booking Details

The system manages the following information:

- Booking ID
- Customer Name
- Hall Name
- Event Date
- Hall Capacity
- Rent Amount
- Booking Status

## Validation Rules

- Event date must be in the future.
- Hall capacity must be greater than 50.
- Rent amount must be greater than 0.
- Booking status is required (CONFIRMED, PENDING or CANCELLED).
- The same hall cannot be booked for the same date.

## Database Setup

1. Install MySQL.
2. Create a database named `marriage_hall_db`.
3. Configure your MySQL username in `application.properties` (or set the `DB_USERNAME` environment variable).
4. Set your database password using the `DB_PASSWORD` environment variable.

The booking table is created automatically when the application starts.

## How to Run

1. Clone this repository.
   ```
   git clone https://github.com/Ashmi39/Marriage-Hall-Booking-Management.git
   ```
2. Open the project in your IDE (Eclipse, IntelliJ or VS Code).
3. Configure the MySQL database.
4. Set the `DB_PASSWORD` environment variable.
5. Run the Spring Boot application (`mvn spring-boot:run`).
6. Open your browser and visit:
   ```
   http://localhost:8080
   ```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/hallbookings` | Get all bookings |
| GET | `/api/v1/hallbookings/next-id` | Get the next booking ID |
| GET | `/api/v1/hallbookings/{id}` | Get booking by ID |
| POST | `/api/v1/hallbookings` | Create a new booking |
| PUT | `/api/v1/hallbookings/{id}` | Update a booking |
| DELETE | `/api/v1/hallbookings/{id}` | Delete a booking |
| GET | `/api/v1/hallbookings/reports/dates?start=YYYY-MM-DD&end=YYYY-MM-DD` | Filter bookings by date range |
| GET | `/api/v1/hallbookings/reports/capacity?minCapacity=VALUE` | Filter bookings by minimum capacity |
| GET | `/api/v1/hallbookings/reports/status?status=STATUS` | Filter bookings by status |

## Live Demo

Deployed Website: https://marriage-hall-booking-management.onrender.com

## Screenshots

### Home Page
[Home Page]<img width="1344" height="624" alt="Screenshot 2026-11-29 213243" src="https://github.com/user-attachments/assets/097981ec-329b-4aa2-a506-b2501363e8ce" />

### Add New Booking
[Add New Booking]<img width="1319" height="634" alt="Screenshot 2026-11-29 213047" src="https://github.com/user-attachments/assets/802264b8-2f7f-4e04-94fb-e52ff9ff142d" />

### Booking Saved (with Booking ID)
[Booking Saved]<img width="1356" height="611" alt="Screenshot 2026-11-29 213114" src="https://github.com/user-attachments/assets/88c11e6b-e68a-4529-ad45-5221e25c5ccd" />

### Booking Records
[Booking Records]<img width="1339" height="641" alt="Screenshot 2026-11-29 213150" src="https://github.com/user-attachments/assets/6fe2b8be-f7f8-4315-a51a-edd5678d954d" />

### Edit Booking
[Edit Booking]<img width="1304" height="610" alt="Screenshot 2026-11-29 213555" src="https://github.com/user-attachments/assets/2adf12d5-17fe-4bb0-81cf-492deadbd5ea" />

### Booking Reports
[Booking Reports]<img width="1353" height="622" alt="Screenshot 2026-11-29 213942" src="https://github.com/user-attachments/assets/d27cdd65-da45-47f4-a5e3-7c719e1bfd18" />

### Booking Reports Results
[Booking Reports Results]<img width="1312" height="623" alt="Screenshot 2026-11-29 213905" src="https://github.com/user-attachments/assets/4e4473b5-d7ea-4e74-9209-784cc6af1df6" />
<img width="1364" height="630" alt="Screenshot 2026-11-29 213846" src="https://github.com/user-attachments/assets/4f372491-7756-4c80-bcb0-8bdd33ae45b6" />

## Author

Ashmi R Poojary (USN: 4AL24CS039)








<img width="1319" height="634" alt="Screenshot 2026-11-29 213047" src="https://github.com/user-attachments/assets/802264b8-2f7f-4e04-94fb-e52ff9ff142d" />
<img width="1326" height="615" alt="Screenshot 2026-11-29 214007" src="https://github.com/user-attachments/assets/ec923ccb-138e-4d10-a0a4-ded3dd87a142" />
<img width="1353" height="622" alt="Screenshot 2026-11-29 213942" src="https://github.com/user-attachments/assets/d27cdd65-da45-47f4-a5e3-7c719e1bfd18" />
<img width="1312" height="623" alt="Screenshot 2026-11-29 213905" src="https://github.com/user-attachments/assets/4e4473b5-d7ea-4e74-9209-784cc6af1df6" />
<img width="1364" height="630" alt="Screenshot 2026-11-29 213846" src="https://github.com/user-attachments/assets/4f372491-7756-4c80-bcb0-8bdd33ae45b6" />
<img width="1365" height="631" alt="Screenshot 2026-11-29 213734" src="https://github.com/user-attachments/assets/f140d095-d098-4acc-9794-74df8ca21ab8" />
<img width="1304" height="610" alt="Screenshot 2026-11-29 213555" src="https://github.com/user-attachments/assets/2adf12d5-17fe-4bb0-81cf-492deadbd5ea" />
<img width="1344" height="624" alt="Screenshot 2026-11-29 213243" src="https://github.com/user-attachments/assets/097981ec-329b-4aa2-a506-b2501363e8ce" />
<img width="1339" height="641" alt="Screenshot 2026-11-29 213150" src="https://github.com/user-attachments/assets/6fe2b8be-f7f8-4315-a51a-edd5678d954d" />
<img width="1356" height="611" alt="Screenshot 2026-11-29 213114" src="https://github.com/user-attachments/assets/88c11e6b-e68a-4529-ad45-5221e25c5ccd" />

























































e00ce-1d98-4aca-bda5-7f4fc68ce5eb
