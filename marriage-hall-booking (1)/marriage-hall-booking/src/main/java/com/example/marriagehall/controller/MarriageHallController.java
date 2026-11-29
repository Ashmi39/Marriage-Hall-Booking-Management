package com.example.marriagehall.controller;

import com.example.marriagehall.dto.HallBookingDTO;
import com.example.marriagehall.service.MarriageHallService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/hallbookings")
public class MarriageHallController {

    private final MarriageHallService service;

    public MarriageHallController(MarriageHallService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<HallBookingDTO> create(@Valid @RequestBody HallBookingDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }

    @GetMapping
    public ResponseEntity<List<HallBookingDTO>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    /** Next booking ID that will be assigned (shown on the New booking form). */
    @GetMapping("/next-id")
    public ResponseEntity<Map<String, Integer>> nextId() {
        return ResponseEntity.ok(Map.of("nextId", service.nextId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<HallBookingDTO> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<HallBookingDTO> update(@PathVariable Integer id, @Valid @RequestBody HallBookingDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    // ---------------- Reports ----------------

    @GetMapping("/reports/dates")
    public ResponseEntity<List<HallBookingDTO>> byDates(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return ResponseEntity.ok(service.reportByDates(start, end));
    }

    @GetMapping("/reports/capacity")
    public ResponseEntity<List<HallBookingDTO>> byCapacity(@RequestParam Integer minCapacity) {
        return ResponseEntity.ok(service.reportByCapacity(minCapacity));
    }

    @GetMapping("/reports/status")
    public ResponseEntity<List<HallBookingDTO>> byStatus(@RequestParam String status) {
        return ResponseEntity.ok(service.reportByStatus(status));
    }
}
