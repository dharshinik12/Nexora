package com.nexora.dashboard.controller;

import com.nexora.dashboard.dto.UserDTO;
import com.nexora.dashboard.entity.User;
import com.nexora.dashboard.enums.RoleName;
import com.nexora.dashboard.service.AuthService;
import com.nexora.dashboard.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final AuthService authService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserDTO>> getUsers() {
        User currentUser = authService.getCurrentUser();
        List<UserDTO> users = userService.getUsersByTenant(currentUser.getTenant().getId());
        return ResponseEntity.ok(users);
    }

    @PutMapping("/{id}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserDTO> changeRole(@PathVariable Long id, @RequestBody Map<String, String> request) {
        String roleName = request.get("role");
        if (roleName == null)
            throw new IllegalArgumentException("Role is required");

        User currentUser = authService.getCurrentUser();
        RoleName newRole = RoleName.valueOf(roleName.toUpperCase());
        UserDTO updated = userService.changeUserRole(id, newRole, currentUser.getId());
        return ResponseEntity.ok(updated);
    }
}
