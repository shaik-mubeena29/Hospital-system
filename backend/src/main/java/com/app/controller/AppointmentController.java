 package com.app.controller;

import com.app.entity.Appointment;
import com.app.entity.Doctor;
import com.app.repository.AppointmentRepository;
import com.app.repository.DoctorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:3000")
public class AppointmentController {

    private final AppointmentRepository appointmentRepo;
    private final DoctorRepository doctorRepo;

    public AppointmentController(AppointmentRepository appointmentRepo, DoctorRepository doctorRepo) {
        this.appointmentRepo = appointmentRepo;
        this.doctorRepo = doctorRepo;
    }

    // GET all
    @GetMapping
    public List<Appointment> getAll() {
        return appointmentRepo.findAll();
    }

    // POST (FIXED)
    @PostMapping
    public Appointment add(@RequestBody Appointment a) {
        Long doctorId = a.getDoctor().getId();
        Doctor doctor = doctorRepo.findById(doctorId).orElseThrow();

        a.setDoctor(doctor);

        return appointmentRepo.save(a);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        appointmentRepo.deleteById(id);
    }
}