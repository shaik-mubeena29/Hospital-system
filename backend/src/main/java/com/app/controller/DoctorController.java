 package com.app.controller;

import com.app.entity.Doctor;
import com.app.repository.DoctorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "http://localhost:3000")
public class DoctorController {

    private final DoctorRepository repo;

    public DoctorController(DoctorRepository repo) {
        this.repo = repo;
    }

    // GET ALL
    @GetMapping
    public List<Doctor> getAll() {
        return repo.findAll();
    }

    // ADD
    @PostMapping
    public Doctor add(@RequestBody Doctor d) {
        return repo.save(d);
    }

    // UPDATE ✅
    @PutMapping("/{id}")
    public Doctor update(@PathVariable Long id, @RequestBody Doctor d) {
        d.setId(id);
        return repo.save(d);
    }

    // DELETE ✅
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}