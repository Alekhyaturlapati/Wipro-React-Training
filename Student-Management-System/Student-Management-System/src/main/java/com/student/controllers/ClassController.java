package com.student.controllers;

import com.student.entity.SchoolClass;
import com.student.repository.ClassRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/classes")
public class ClassController {

    @Autowired
    private ClassRepository classRepo;

    @GetMapping
    public List<SchoolClass> getAllClasses() {
        return classRepo.findAll();
    }

    @PostMapping
    public SchoolClass createClass(@RequestBody SchoolClass schoolClass) {
        return classRepo.save(schoolClass);
    }

    @PutMapping("/{id}")
    public SchoolClass updateClass(@PathVariable Long id, @RequestBody SchoolClass updated) {
        return classRepo.findById(id).map(cls -> {
            cls.setName(updated.getName());
            cls.setRoom(updated.getRoom());
            cls.setTeacher(updated.getTeacher());
            return classRepo.save(cls);
        }).orElseThrow(() -> new RuntimeException("Class not found"));
    }

    @DeleteMapping("/{id}")
    public void deleteClass(@PathVariable Long id) {
        classRepo.deleteById(id);
    }
}
