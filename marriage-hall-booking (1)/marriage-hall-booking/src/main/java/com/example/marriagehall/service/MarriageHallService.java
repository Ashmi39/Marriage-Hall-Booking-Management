package com.example.marriagehall.service;

import com.example.marriagehall.dto.HallBookingDTO;

import java.time.LocalDate;
import java.util.List;

public interface MarriageHallService {
    HallBookingDTO create(HallBookingDTO dto);
    List<HallBookingDTO> getAll();
    HallBookingDTO getById(Integer id);
    HallBookingDTO update(Integer id, HallBookingDTO dto);
    void delete(Integer id);
    Integer nextId();

    List<HallBookingDTO> reportByDates(LocalDate start, LocalDate end);
    List<HallBookingDTO> reportByCapacity(Integer minCapacity);
    List<HallBookingDTO> reportByStatus(String status);
}
