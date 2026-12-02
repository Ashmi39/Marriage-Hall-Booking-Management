
package com.example.marriagehall.service;

import com.example.marriagehall.dto.HallBookingDTO;
import com.example.marriagehall.entity.MarriageHallBooking;
import com.example.marriagehall.exception.BadRequestException;
import com.example.marriagehall.exception.BookingConflictException;
import com.example.marriagehall.exception.ResourceNotFoundException;
import com.example.marriagehall.repository.MarriageHallRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

@Service
@Transactional
public class MarriageHallServiceImpl implements MarriageHallService {

    private static final Set<String> STATUSES =
            Set.of("CONFIRMED", "PENDING", "CANCELLED");

    private final MarriageHallRepository repository;

    public MarriageHallServiceImpl(MarriageHallRepository repository) {
        this.repository = repository;
    }

    @Override
    public HallBookingDTO create(HallBookingDTO dto) {
        validateBusinessRules(dto, null, true);

        MarriageHallBooking entity = new MarriageHallBooking();
        copyToEntity(dto, entity);

        return toDto(repository.save(entity));
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getAll() {
        return repository.findAll()
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public HallBookingDTO getById(Integer id) {
        return toDto(find(id));
    }

    @Override
    public HallBookingDTO update(Integer id, HallBookingDTO dto) {
        MarriageHallBooking existing = find(id);

        boolean dateChanged =
                !dto.getEventDate().equals(existing.getEventDate());

        validateBusinessRules(dto, id, dateChanged);

        copyToEntity(dto, existing);

        return toDto(repository.save(existing));
    }

    // Calculate the next displayed booking ID
    @Override
    @Transactional(readOnly = true)
    public Integer nextId() {
        return repository.findAll()
                .stream()
                .map(MarriageHallBooking::getBookingId)
                .max(Integer::compare)
                .orElse(0) + 1;
    }

    @Override
    public void delete(Integer id) {
        repository.delete(find(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> reportByDates(
            LocalDate start, LocalDate end) {

        if (start == null || end == null) {
            throw new BadRequestException(
                    "Both start and end dates are required");
        }

        if (end.isBefore(start)) {
            throw new BadRequestException(
                    "End date must not be before start date");
        }

        return repository.findByEventDateBetween(start, end)
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> reportByCapacity(
            Integer minCapacity) {

        if (minCapacity == null || minCapacity < 0) {
            throw new BadRequestException(
                    "minCapacity must be zero or more");
        }

        return repository.findByHallCapacityGreaterThanEqual(minCapacity)
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> reportByStatus(String status) {

        if (status == null ||
                !STATUSES.contains(status.trim().toUpperCase())) {

            throw new BadRequestException(
                    "Status must be CONFIRMED, PENDING or CANCELLED");
        }

        return repository.findByBookingStatusIgnoreCase(status.trim())
                .stream()
                .map(this::toDto)
                .toList();
    }

    // ---------- Helper methods ----------

    private void validateBusinessRules(
            HallBookingDTO dto,
            Integer excludeId,
            boolean checkFutureDate) {

        if (checkFutureDate &&
                !dto.getEventDate().isAfter(LocalDate.now())) {

            throw new BadRequestException(
                    "Event date must be a future date");
        }

        if (dto.getHallCapacity() <= 50) {
            throw new BadRequestException(
                    "Hall capacity must be greater than 50");
        }

        if (dto.getRentAmount().signum() <= 0) {
            throw new BadRequestException(
                    "Rent amount must be greater than 0");
        }

        boolean willBeActive =
                !"CANCELLED".equalsIgnoreCase(dto.getBookingStatus());

        if (willBeActive &&
                repository.existsConflict(
                        dto.getHallName().trim(),
                        dto.getEventDate(),
                        excludeId)) {

            throw new BookingConflictException(
                    "'" + dto.getHallName().trim()
                    + "' is already booked on "
                    + dto.getEventDate());
        }
    }

    private MarriageHallBooking find(Integer id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Booking with ID " + id + " not found"));
    }

    private void copyToEntity(
            HallBookingDTO dto,
            MarriageHallBooking entity) {

        entity.setCustomerName(dto.getCustomerName().trim());
        entity.setHallName(dto.getHallName().trim());
        entity.setEventDate(dto.getEventDate());
        entity.setHallCapacity(dto.getHallCapacity());
        entity.setRentAmount(dto.getRentAmount());
        entity.setBookingStatus(
                dto.getBookingStatus().trim().toUpperCase());
    }

    private HallBookingDTO toDto(MarriageHallBooking entity) {

        HallBookingDTO dto = new HallBookingDTO();

        dto.setBookingId(entity.getBookingId());
        dto.setCustomerName(entity.getCustomerName());
        dto.setHallName(entity.getHallName());
        dto.setEventDate(entity.getEventDate());
        dto.setHallCapacity(entity.getHallCapacity());
        dto.setRentAmount(entity.getRentAmount());
        dto.setBookingStatus(entity.getBookingStatus());

        return dto;
    }
}
