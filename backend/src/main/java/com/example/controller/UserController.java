package com.example.controller;

import com.example.service.UserService;
import org.springframework.web.bind.annotation.*;

/**
 * UserController — starter class for demo.
 * REST endpoints will be generated during the demo using Copilot.
 */
@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // TODO: GET /api/v1/users
    // TODO: GET /api/v1/users/{id}
    // TODO: POST /api/v1/users
    // TODO: PUT /api/v1/users/{id}
    // TODO: DELETE /api/v1/users/{id}
}
