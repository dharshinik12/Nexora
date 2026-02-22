package com.nexora.dashboard.service;

import com.nexora.dashboard.dto.UserDTO;
import com.nexora.dashboard.entity.Role;
import com.nexora.dashboard.entity.User;
import com.nexora.dashboard.enums.RoleName;
import com.nexora.dashboard.repository.RoleRepository;
import com.nexora.dashboard.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    public List<UserDTO> getUsersByTenant(Long tenantId) {
        return userRepository.findByTenantId(tenantId).stream()
                .map(AuthService::toUserDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public UserDTO changeUserRole(Long userId, RoleName newRole, Long currentUserId) {
        if (userId.equals(currentUserId)) {
            throw new IllegalArgumentException("You cannot change your own role");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User not found with ID: " + userId));

        Role role = roleRepository.findByName(newRole)
                .orElseThrow(() -> new EntityNotFoundException("Role not found: " + newRole));

        // Check if this is the last admin
        if (user.getRole().getName() == RoleName.ADMIN && newRole != RoleName.ADMIN) {
            long adminCount = userRepository.findByTenantId(user.getTenant().getId()).stream()
                    .filter(u -> u.getRole().getName() == RoleName.ADMIN)
                    .count();
            if (adminCount <= 1) {
                throw new IllegalArgumentException("Cannot remove the last admin from the tenant");
            }
        }

        user.setRole(role);
        user = userRepository.save(user);

        return AuthService.toUserDTO(user);
    }
}
