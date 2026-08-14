package com.smartcare.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smartcare.entity.Appointment;

public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {

}