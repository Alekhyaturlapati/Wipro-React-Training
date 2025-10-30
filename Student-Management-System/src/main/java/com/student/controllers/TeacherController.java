package com.student.controllers;


import com.student.entity.Teacher;
import com.student.repository.TeacherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/teachers")
public class TeacherController {

    @Autowired
    private TeacherRepository teacherRepo;

    @GetMapping
    public List<Teacher> getAllTeachers() {
        return teacherRepo.findAll();
    }

    @PostMapping
    public Teacher createTeacher(@RequestBody Teacher teacher) {
        return teacherRepo.save(teacher);
    }

    @PutMapping("/{id}")
    public Teacher updateTeacher(@PathVariable Long id, @RequestBody Teacher updated) {
        return teacherRepo.findById(id).map(teacher -> {
            teacher.setName(updated.getName());
            teacher.setEmail(updated.getEmail());
            teacher.setSubject(updated.getSubject());
            return teacherRepo.save(teacher);
        }).orElseThrow(() -> new RuntimeException("Teacher not found"));
    }

    @DeleteMapping("/{id}")
    public void deleteTeacher(@PathVariable Long id) {
        teacherRepo.deleteById(id);
    }
}
