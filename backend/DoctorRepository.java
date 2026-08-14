package com.smartcare.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartcare.entity.Doctor;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
}