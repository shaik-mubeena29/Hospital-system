 package com.app.entity;

import jakarta.persistence.*;

@Entity
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String patientName;
    private String date;
    private String time; // ✅ MOVED INSIDE CLASS

    @ManyToOne
    private Doctor doctor;

    // ================= GETTERS =================

    public Long getId() {
        return id;
    }

    public String getPatientName() {
        return patientName;
    }

    public String getDate() {
        return date;
    }

    public String getTime() { // ✅ NOW INSIDE
        return time;
    }

    public Doctor getDoctor() {
        return doctor;
    }

    // ================= SETTERS =================

    public void setId(Long id) {
        this.id = id;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public void setTime(String time) { // ✅ NOW INSIDE
        this.time = time;
    }

    public void setDoctor(Doctor doctor) {
        this.doctor = doctor;
    }
}