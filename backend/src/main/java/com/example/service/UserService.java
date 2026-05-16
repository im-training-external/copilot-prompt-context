package com.example.service;

import com.example.dto.UserDTO;
import com.example.repository.UserRepository;
import org.springframework.stereotype.Service;

/**
 * UserService — starter class for demo.
 * Copilot will be used to generate CRUD operations during the demo.
 */
@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // TODO: Implement getUserById
    // TODO: Implement createUser
    // TODO: Implement updateUser
    // TODO: Implement deleteUser
    // TODO: Implement listUsers with pagination
}
