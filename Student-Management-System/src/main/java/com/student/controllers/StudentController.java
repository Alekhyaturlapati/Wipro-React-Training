package com.student.controllers;

import com.student.entity.Student;
import com.student.entity.SchoolClass;
import com.student.repository.StudentRepository;
import com.student.repository.ClassRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentRepository studentRepo;

    @Autowired
    private ClassRepository classRepo; // Inject class repository

    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepo.findAll();
    }

    @PostMapping
    public Student createStudent(@RequestBody Student student) {
        if (student.getSchoolClass() != null && student.getSchoolClass().getId() != null) {
            SchoolClass cls = classRepo.findById(student.getSchoolClass().getId())
                .orElseThrow(() -> new RuntimeException("Class not found with id " + student.getSchoolClass().getId()));
            student.setSchoolClass(cls);
        }
        return studentRepo.save(student);
    }

    @PutMapping("/{id}")
    public Student updateStudent(@PathVariable Long id, @RequestBody Student updated) {
        return studentRepo.findById(id).map(student -> {
            student.setName(updated.getName());
            student.setAge(updated.getAge());
            student.setEmail(updated.getEmail());

            if (updated.getSchoolClass() != null && updated.getSchoolClass().getId() != null) {
                SchoolClass cls = classRepo.findById(updated.getSchoolClass().getId())
                    .orElseThrow(() -> new RuntimeException("Class not found with id " + updated.getSchoolClass().getId()));
                student.setSchoolClass(cls);
            } else {
                student.setSchoolClass(null); // Remove class if null provided
            }

            return studentRepo.save(student);
        }).orElseThrow(() -> new RuntimeException("Student not found with id " + id));
    }

    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable Long id) {
        studentRepo.deleteById(id);
    }
}
