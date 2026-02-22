package com.nexora.dashboard.controller;

import com.nexora.dashboard.dto.DashboardStatsDTO;
import com.nexora.dashboard.entity.User;
import com.nexora.dashboard.service.AuthService;
import com.nexora.dashboard.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;
    private final AuthService authService;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getStats() {
        User currentUser = authService.getCurrentUser();
        DashboardStatsDTO stats = dashboardService.getStats(currentUser.getTenant().getId());
        return ResponseEntity.ok(stats);
    }
}
