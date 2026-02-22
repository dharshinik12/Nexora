package com.nexora.dashboard.controller;

import com.nexora.dashboard.dto.EmployeeDTO;
import com.nexora.dashboard.entity.User;
import com.nexora.dashboard.enums.EmployeeStatus;
import com.nexora.dashboard.service.AuthService;
import com.nexora.dashboard.service.EmployeeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;
    private final AuthService authService;

    @GetMapping
    public ResponseEntity<Page<EmployeeDTO>> getEmployees(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "id") String sort,
            @RequestParam(defaultValue = "asc") String direction,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) EmployeeStatus status,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) BigDecimal minSalary,
            @RequestParam(required = false) BigDecimal maxSalary,
            @RequestParam(required = false) LocalDate fromDate,
            @RequestParam(required = false) LocalDate toDate) {

        User currentUser = authService.getCurrentUser();
        Sort sortObj = Sort.by(Sort.Direction.fromString(direction), sort);
        Pageable pageable = PageRequest.of(page, size, sortObj);

        Page<EmployeeDTO> employees = employeeService.getEmployees(
                currentUser.getTenant().getId(), department, status, name,
                minSalary, maxSalary, fromDate, toDate, pageable);

        return ResponseEntity.ok(employees);
    }

    @GetMapping("/{id}")
    public ResponseEntity<EmployeeDTO> getEmployee(@PathVariable Long id) {
        User currentUser = authService.getCurrentUser();
        EmployeeDTO employee = employeeService.getEmployeeById(id, currentUser.getTenant().getId());
        return ResponseEntity.ok(employee);
    }

    @PostMapping
    public ResponseEntity<EmployeeDTO> createEmployee(@Valid @RequestBody EmployeeDTO dto) {
        User currentUser = authService.getCurrentUser();
        EmployeeDTO created = employeeService.createEmployee(dto, currentUser.getTenant().getId(), currentUser.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EmployeeDTO> updateEmployee(@PathVariable Long id, @Valid @RequestBody EmployeeDTO dto) {
        User currentUser = authService.getCurrentUser();
        EmployeeDTO updated = employeeService.updateEmployee(id, dto, currentUser.getTenant().getId(),
                currentUser.getId());
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long id) {
        User currentUser = authService.getCurrentUser();
        employeeService.deleteEmployee(id, currentUser.getTenant().getId(), currentUser.getId());
        return ResponseEntity.noContent().build();
    }
}
