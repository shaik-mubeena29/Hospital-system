 package com.app.controller;

import com.app.entity.User;
import com.app.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    private final UserRepository repo;

    public UserController(UserRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/register")
    public String register(@RequestBody User user) {

        if (repo.findByEmail(user.getEmail()) != null) {
            return "EXISTS";
        }

        if (!user.getEmail().contains("@")) {
            return "INVALID_EMAIL";
        }

        if (user.getPassword().length() < 6) {
            return "WEAK_PASSWORD";
        }

        repo.save(user);
        return "SUCCESS";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {

        User existing = repo.findByEmail(user.getEmail());

        if (existing == null) {
            return "NOT_FOUND";
        }

        if (!existing.getPassword().equals(user.getPassword())) {
            return "WRONG_PASSWORD";
        }

        return "SUCCESS";
    }
}