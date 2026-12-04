# Marriage Hall Booking Management System

A full-stack web application for managing marriage hall reservations. A **Spring Boot REST API** stores data in **MySQL** through Spring Data JPA, and a multi-page **HTML5 + Bootstrap 5 + Vanilla JavaScript** frontend lets staff add, view, edit, delete and report on bookings.

## Overview

Marriage halls need to record who has booked which hall, on which date, for how many guests and at what rent, and they must avoid booking the same hall twice on one day. This project does that. Each booking gets an auto-generated Booking ID, which is shown on the new booking form (as the next ID) and on the confirmation page after saving.

## Key Features

- Create, view, edit and delete hall bookings (full CRUD)
- Separate pages for each operation (dashboard, list, add, edit, details, reports)
- Next Booking ID shown on the New Booking form; saved ID shown on the confirmation page
- Double-booking prevention: the same hall cannot have two active bookings on the same date (cancelled bookings do not block a date)
- Reports by event date range, minimum hall capacity and booking status
- Search box on the bookings list; booking counts on the dashboard
- Delete confirmation pop-up, coloured status badges, and clear success and error alerts
- Validation on both the form (browser) and the server (Bean Validation and service rules)
- Responsive layout for desktop and mobile

## Technologies Used

| Area | Technology |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap 5, Vanilla JavaScript (`fetch()` API, `URLSearchParams`) |
| Backend | Java 17, Spring Boot 3, Spring Web (REST), Spring Data JPA (Hibernate), Bean Validation |
| Database | MySQL 8 |
| Build tool | Maven |
| Tools | Git and GitHub, MySQL Workbench, VS Code or IntelliJ, Postman or curl |

## Architecture

```
Browser (HTML / Bootstrap / JS)
        |  JSON over HTTP
        v
MarriageHallController -> MarriageHallService / Impl -> MarriageHallRepository -> MySQL
```

## Project Structure

```
src/main/java/com/example/marriagehall/
  controller/   MarriageHallController
  service/      MarriageHallService, MarriageHallServiceImpl
  repository/   MarriageHallRepository
  entity/       MarriageHallBooking
  dto/          HallBookingDTO
  exception/    GlobalExceptionHandler and custom exceptions
src/main/resources/
  application.properties
  static/       index.html, bookings.html, add-booking.html,
                edit-booking.html, view-booking.html, reports.html,
                css/style.css, js/app.js
screenshots/    images used in this README
```

## Database & Environment Setup

1. Install **MySQL 8** and make sure it is running.
2. The application creates the database `marriage_hall_db` and the bookings table automatically on first start (`spring.jpa.hibernate.ddl-auto=update`). You can also create the database yourself:
   ```sql
   CREATE DATABASE marriage_hall_db;
   ```
3. Database settings are read from **environment variables**, so no passwords are stored in the code:

   | Variable | Meaning | Default if not set |
   |---|---|---|
   | `DB_URL` | JDBC URL of the database | `jdbc:mysql://localhost:3306/marriage_hall_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true` |
   | `DB_USERNAME` | MySQL user | `root` |
   | `DB_PASSWORD` | MySQL password | `root` |
   | `SERVER_PORT` | Port for the app | `8080` |

   Set them before running. Windows (PowerShell):
   ```powershell
   $env:DB_USERNAME="root"
   $env:DB_PASSWORD="your_mysql_password"
   ```
   Linux / macOS:
   ```bash
   export DB_USERNAME=root
   export DB_PASSWORD=your_mysql_password
   ```
4. Database table (created by JPA): `marriage_hall_bookings`

   | Column | Type | Rule |
   |---|---|---|
   | booking_id | INT | Primary key, auto increment |
   | customer_name | VARCHAR(100) | Not null |
   | hall_name | VARCHAR(100) | Not null |
   | event_date | DATE | Not null |
   | hall_capacity | INT | Not null |
   | rent_amount | DECIMAL(10,2) | Not null |
   | booking_status | VARCHAR(20) | Not null |

## How to Run

**Prerequisites:** JDK 17 or higher, Maven, MySQL 8, Git

```bash
# 1. Clone the repository
git clone https://github.com/Ashmi39/Marriage-Hall-Booking-Management.git
cd Marriage-Hall-Booking-Management

# 2. Set DB_USERNAME and DB_PASSWORD (see the section above)

# 3. Run the application
mvn spring-boot:run
```

Then open **http://localhost:8080/index.html** in your browser.

To build a jar instead:
```bash
mvn clean package -DskipTests
java -jar target/marriage-hall-booking-1.0.0.jar
```

## API Endpoints

Base path: `/api/v1/hallbookings`

| Operation | Method and path | Input | Success | Errors |
|---|---|---|---|---|
| Add booking | `POST /api/v1/hallbookings` | JSON body | 201 | 400, 409 |
| List all | `GET /api/v1/hallbookings` | none | 200 | |
| Next booking ID | `GET /api/v1/hallbookings/next-id` | none | 200 | |
| Get by ID | `GET /api/v1/hallbookings/{id}` | path `id` | 200 | 404 |
| Update | `PUT /api/v1/hallbookings/{id}` | path `id` + JSON body | 200 | 400, 404, 409 |
| Delete | `DELETE /api/v1/hallbookings/{id}` | path `id` | 204 | 404 |
| Report: date range | `GET /api/v1/hallbookings/reports/dates?start=&end=` | `start`, `end` (yyyy-MM-dd) | 200 | 400 |
| Report: capacity | `GET /api/v1/hallbookings/reports/capacity?minCapacity=` | `minCapacity` | 200 | 400 |
| Report: status | `GET /api/v1/hallbookings/reports/status?status=` | `status` | 200 | 400 |

Error codes: `400` invalid input, `404` booking not found, `409` hall already booked on that date.

**Sample request body**
```json
{
  "customerName": "Anitha Rao",
  "hallName": "Lotus Hall",
  "eventDate": "2027-02-14",
  "hallCapacity": 300,
  "rentAmount": 75000.00,
  "bookingStatus": "CONFIRMED"
}
```

## Validation Rules

| Field | Rule |
|---|---|
| Customer name | Required, up to 100 characters |
| Hall name | Required, up to 100 characters |
| Event date | Required, must be a future date (on edit, checked only when the date is changed) |
| Hall capacity | Required, greater than 50 |
| Rent amount | Required, greater than 0 (up to 2 decimals) |
| Booking status | `CONFIRMED`, `PENDING` or `CANCELLED` |
| Hall and date | The same hall cannot have two non-cancelled bookings on the same date |

## Live Demo Link

Live URL: https://your-app.onrender.com

## Screenshots

| Dashboard | New Booking (with next ID) |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![New Booking](screenshots/add-booking.png) |

| Booking Saved (confirmation with ID) | All Bookings |
|---|---|
| ![Booking Saved](screenshots/booking-details.png) | ![All Bookings](screenshots/bookings.png) |

| Edit Booking | Delete Confirmation |
|---|---|
| ![Edit Booking](screenshots/edit-booking.png) | ![Delete Confirmation](screenshots/delete-confirmation.png) |

| Reports | Database Table (MySQL) |
|---|---|
| ![Reports](screenshots/reports.png) | ![Database](screenshots/database.png) |

## Author Details

| Name | USN / Roll Number |
|---|---|
| Your Full Name | Your USN |
