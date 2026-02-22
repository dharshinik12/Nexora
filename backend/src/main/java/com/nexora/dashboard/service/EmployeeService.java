package com.nexora.dashboard.service;

import com.nexora.dashboard.dto.EmployeeDTO;
import com.nexora.dashboard.entity.*;
import com.nexora.dashboard.enums.EmployeeStatus;
import com.nexora.dashboard.repository.*;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final TenantRepository tenantRepository;
    private final AuditLogRepository auditLogRepository;

    public Page<EmployeeDTO> getEmployees(Long tenantId, String department, EmployeeStatus status,
            String name, BigDecimal minSalary, BigDecimal maxSalary,
            LocalDate fromDate, LocalDate toDate, Pageable pageable) {

        Specification<Employee> spec = Specification
                .where(EmployeeSpecification.hasTenant(tenantId))
                .and(EmployeeSpecification.hasDepartment(department))
                .and(EmployeeSpecification.hasStatus(status))
                .and(EmployeeSpecification.nameLike(name))
                .and(EmployeeSpecification.salaryBetween(minSalary, maxSalary))
                .and(EmployeeSpecification.joiningDateBetween(fromDate, toDate));

        return employeeRepository.findAll(spec, pageable).map(this::toDTO);
    }

    public EmployeeDTO getEmployeeById(Long id, Long tenantId) {
        Employee employee = employeeRepository.findByIdAndTenantId(id, tenantId)
                .orElseThrow(() -> new EntityNotFoundException("Employee not found with ID: " + id));
        return toDTO(employee);
    }

    @Transactional
    public EmployeeDTO createEmployee(EmployeeDTO dto, Long tenantId, Long userId) {
        Tenant tenant = tenantRepository.findById(tenantId)
                .orElseThrow(() -> new EntityNotFoundException("Tenant not found"));

        Employee employee = Employee.builder()
                .name(dto.getName())
                .department(dto.getDepartment())
                .designation(dto.getDesignation())
                .salary(dto.getSalary())
                .joiningDate(dto.getJoiningDate())
                .status(dto.getStatus())
                .tenant(tenant)
                .build();

        employee = employeeRepository.save(employee);
        logAudit("CREATE", "Employee", employee.getId(), userId, tenantId,
                "Created employee: " + employee.getName());

        return toDTO(employee);
    }

    @Transactional
    public EmployeeDTO updateEmployee(Long id, EmployeeDTO dto, Long tenantId, Long userId) {
        Employee employee = employeeRepository.findByIdAndTenantId(id, tenantId)
                .orElseThrow(() -> new EntityNotFoundException("Employee not found with ID: " + id));

        employee.setName(dto.getName());
        employee.setDepartment(dto.getDepartment());
        employee.setDesignation(dto.getDesignation());
        employee.setSalary(dto.getSalary());
        employee.setJoiningDate(dto.getJoiningDate());
        employee.setStatus(dto.getStatus());

        employee = employeeRepository.save(employee);
        logAudit("UPDATE", "Employee", employee.getId(), userId, tenantId,
                "Updated employee: " + employee.getName());

        return toDTO(employee);
    }

    @Transactional
    public void deleteEmployee(Long id, Long tenantId, Long userId) {
        Employee employee = employeeRepository.findByIdAndTenantId(id, tenantId)
                .orElseThrow(() -> new EntityNotFoundException("Employee not found with ID: " + id));

        employeeRepository.delete(employee);
        logAudit("DELETE", "Employee", id, userId, tenantId,
                "Deleted employee: " + employee.getName());
    }

    private void logAudit(String action, String entity, Long entityId, Long userId, Long tenantId, String details) {
        AuditLog log = AuditLog.builder()
                .action(action)
                .entity(entity)
                .entityId(entityId)
                .userId(userId)
                .tenantId(tenantId)
                .details(details)
                .build();
        auditLogRepository.save(log);
    }

    private EmployeeDTO toDTO(Employee e) {
        return EmployeeDTO.builder()
                .id(e.getId())
                .name(e.getName())
                .department(e.getDepartment())
                .designation(e.getDesignation())
                .salary(e.getSalary())
                .joiningDate(e.getJoiningDate())
                .status(e.getStatus())
                .tenantId(e.getTenant().getId())
                .tenantName(e.getTenant().getName())
                .version(e.getVersion())
                .build();
    }
}
