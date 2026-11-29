package com.example.marriagehall.repository;

import com.example.marriagehall.entity.MarriageHallBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface MarriageHallRepository extends JpaRepository<MarriageHallBooking, Integer> {

    List<MarriageHallBooking> findByEventDateBetween(LocalDate start, LocalDate end);

    List<MarriageHallBooking> findByHallCapacityGreaterThanEqual(Integer capacity);

    List<MarriageHallBooking> findByBookingStatusIgnoreCase(String status);

    /** Double-booking check: same hall + same date, ignoring cancelled bookings and the booking being edited. */
    @Query("""
           select count(b) > 0 from MarriageHallBooking b
           where lower(b.hallName) = lower(:hallName)
             and b.eventDate = :eventDate
             and upper(b.bookingStatus) <> 'CANCELLED'
             and (:excludeId is null or b.bookingId <> :excludeId)
           """)
    boolean existsConflict(@Param("hallName") String hallName,
                           @Param("eventDate") LocalDate eventDate,
                           @Param("excludeId") Integer excludeId);
}
