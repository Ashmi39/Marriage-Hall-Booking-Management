# Marriage Hall Booking Management System

Spring Boot 3 (Java 17) REST API + Bootstrap 5 / Vanilla JS multi-page frontend + MySQL.

Layers: `MarriageHallController -> MarriageHallService(Impl) -> MarriageHallRepository (Spring Data JPA) -> MarriageHallBookings table`

## Run
1. Install JDK 17+, Maven, MySQL 8.
2. Edit `src/main/resources/application.properties` (or set env vars `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`).
   The database `marriage_hall_db` and the table are created automatically.
3. `mvn spring-boot:run`
4. Open http://localhost:8080/index.html

## Frontend pages (src/main/resources/static)
| Page | Purpose |
|---|---|
| index.html | Dashboard: counts + next 5 events |
| bookings.html | Table of all bookings, search, view / edit / delete (confirmation modal) |
| add-booking.html | New booking form. next ID is fetched and shown in the form; after saving you land on view-booking.html showing the generated ID |
| edit-booking.html?id=N | Edit form with the booking ID displayed (read-only) |
| view-booking.html?id=N | Booking details + confirmation banner with the ID |
| reports.html | Date range, minimum capacity, status reports |

## REST API (base: /api/v1/hallbookings)
| Operation | Method & path | Success | Errors |
|---|---|---|---|
| Add | POST /api/v1/hallbookings | 201 + DTO (with bookingId) | 400 validation, 409 double-booking |
| List | GET /api/v1/hallbookings | 200 | |
| Next ID | GET /api/v1/hallbookings/next-id | 200 `{"nextId": 5}` | |
| Get by id | GET /api/v1/hallbookings/{id} | 200 | 404 |
| Update | PUT /api/v1/hallbookings/{id} | 200 | 400, 404, 409 |
| Delete / cancel | DELETE /api/v1/hallbookings/{id} | 204 | 404 |
| Report: dates | GET /reports/dates?start=yyyy-MM-dd&end=yyyy-MM-dd | 200 | 400 |
| Report: capacity | GET /reports/capacity?minCapacity=100 | 200 | 400 |
| Report: status | GET /reports/status?status=CONFIRMED | 200 | 400 |

Sample body:
```json
{"customerName":"Anitha Rao","hallName":"Lotus Hall","eventDate":"2027-02-14","hallCapacity":300,"rentAmount":75000.00,"bookingStatus":"CONFIRMED"}
```

## Business rules
Event date must be in the future (create, or when the date is changed); capacity > 50; rent > 0; status is CONFIRMED / PENDING / CANCELLED;
the same hall cannot have two non-cancelled bookings on the same date.

## Database (auto-created by JPA)
MarriageHallBookings(BookingID INT PK AI, CustomerName VARCHAR(100), HallName VARCHAR(100), EventDate DATE, HallCapacity INT, RentAmount DECIMAL(10,2), BookingStatus VARCHAR(20))
