package com.student.repository;

import com.student.entity.Teacher;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TeacherRepository extends JpaRepository<Teacher, Long> {
    // Custom methods can go here, e.g. findByEmail, findByName, etc.
}

