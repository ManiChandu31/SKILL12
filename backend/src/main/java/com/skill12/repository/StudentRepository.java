package com.skill12.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.retailordermanagement.Student;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
}
