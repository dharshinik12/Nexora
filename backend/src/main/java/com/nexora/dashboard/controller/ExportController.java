package com.nexora.dashboard.controller;

import com.nexora.dashboard.entity.User;
import com.nexora.dashboard.service.AuthService;
import com.nexora.dashboard.service.ExportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/export")
@RequiredArgsConstructor
public class ExportController {

    private final ExportService exportService;
    private final AuthService authService;

    @GetMapping("/employees/csv")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<byte[]> exportEmployeesCsv(
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String status) {

        User currentUser = authService.getCurrentUser();
        String csv = exportService.exportEmployeesToCsv(
                currentUser.getTenant().getId(), department, status);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=employees.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv.getBytes());
    }
}
