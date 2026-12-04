# Marriage Hall Booking Management System

A full-stack web application for managing marriage hall reservations. It has a **Spring Boot REST API** with **MySQL** persistence and a multi-page **HTML5 + Bootstrap 5 + Vanilla JavaScript** frontend.

## Features

- Create, view, edit and delete hall bookings
- The next booking ID is shown on the new booking form, and the saved ID is shown on the confirmation page
- Double-booking prevention for the same hall and date (cancelled bookings don't block a date)
- Reports by event date range, minimum hall capacity, and booking status
- Search on the bookings list and counts on the dashboard
- Delete confirmation, status badges, form validation and clear error messages
- Responsive layout that works on desktop and mobile

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap 5, Vanilla JavaScript (`fetch()` API) |
| Backend | Java 17, Spring Boot 3, Spring Web, Spring Data JPA, Bean Validation |
| Database | MySQL 8 |
| Build tool | Maven |

## Architecture

```
Browser (HTML / Bootstrap / JS)
        |  JSON over HTTP
        v
MarriageHallController  ->  MarriageHallService / Impl  ->  MarriageHallRepository  ->  MySQL
```

## Project structure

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
```

## Getting started

**Prerequisites:** JDK 17+, Maven, MySQL 8

1. Clone the repository
   ```bash
   git clone https://github.com/<your-username>/marriage-hall-booking-management.git
   cd marriage-hall-booking-management
   ```
2. Set your MySQL username and password in `src/main/resources/application.properties`, or use environment variables:
   `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`. The database and table are created automatically.
3. Run the application
   ```bash
   mvn spring-boot:run
   ```
4. Open http://localhost:8080/index.html

## API endpoints

Base path: `/api/v1/hallbookings`

| Operation | Method and path | Success |
|---|---|---|
| Add booking | `POST /api/v1/hallbookings` | 201 |
| List all | `GET /api/v1/hallbookings` | 200 |
| Next booking ID | `GET /api/v1/hallbookings/next-id` | 200 |
| Get by ID | `GET /api/v1/hallbookings/{id}` | 200 |
| Update | `PUT /api/v1/hallbookings/{id}` | 200 |
| Delete | `DELETE /api/v1/hallbookings/{id}` | 204 |
| Report: date range | `GET /api/v1/hallbookings/reports/dates?start=&end=` | 200 |
| Report: capacity | `GET /api/v1/hallbookings/reports/capacity?minCapacity=` | 200 |
| Report: status | `GET /api/v1/hallbookings/reports/status?status=` | 200 |

Error responses: `400` invalid input, `404` booking not found, `409` hall already booked on that date.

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

## Validation rules

- Customer name and hall name are required (max 100 characters)
- Event date must be a future date
- Hall capacity must be greater than 50
- Rent amount must be greater than 0
- Booking status must be `CONFIRMED`, `PENDING` or `CANCELLED`
- The same hall cannot have two active bookings on the same date

