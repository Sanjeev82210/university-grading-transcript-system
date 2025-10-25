package com.university.transcript.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;

import java.util.List;

@Entity
public class Transcript {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToMany
    private List<Course> courses;

    private Double cumulativeGPA;

    @OneToOne
    private Student student;

    public Transcript() {
    }

    public Transcript(Long id, List<Course> courses, Double cumulativeGPA, Student student) {
        this.id = id;
        this.courses = courses;
        this.cumulativeGPA = cumulativeGPA;
        this.student = student;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public List<Course> getCourses() {
        return courses;
    }

    public void setCourses(List<Course> courses) {
        this.courses = courses;
    }

    public Double getCumulativeGPA() {
        return cumulativeGPA;
    }

    public void setCumulativeGPA(Double cumulativeGPA) {
        this.cumulativeGPA = cumulativeGPA;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }
}
