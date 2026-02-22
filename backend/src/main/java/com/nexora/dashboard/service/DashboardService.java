package com.nexora.dashboard.service;

import com.nexora.dashboard.dto.DashboardStatsDTO;
import com.nexora.dashboard.enums.EmployeeStatus;
import com.nexora.dashboard.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final EmployeeRepository employeeRepository;

    public DashboardStatsDTO getStats(Long tenantId) {
        long total = employeeRepository.countByTenantId(tenantId);
        long active = employeeRepository.countByTenantIdAndStatus(tenantId, EmployeeStatus.ACTIVE);
        long inactive = employeeRepository.countByTenantIdAndStatus(tenantId, EmployeeStatus.INACTIVE);
        long onLeave = employeeRepository.countByTenantIdAndStatus(tenantId, EmployeeStatus.ON_LEAVE);

        List<String> departments = employeeRepository.findDistinctDepartmentsByTenantId(tenantId);
        BigDecimal avgSalary = employeeRepository.findAvgSalaryByTenantId(tenantId);

        List<Object[]> deptStats = employeeRepository.findDepartmentStatsByTenantId(tenantId);
        List<DashboardStatsDTO.DeptStatDTO> breakdown = deptStats.stream()
                .map(row -> DashboardStatsDTO.DeptStatDTO.builder()
                        .department((String) row[0])
                        .count((Long) row[1])
                        .avgSalary(row[2] != null ? ((Double) row[2]).longValue() > 0
                                ? BigDecimal.valueOf((Double) row[2]).setScale(2, RoundingMode.HALF_UP)
                                : BigDecimal.ZERO : BigDecimal.ZERO)
                        .build())
                .collect(Collectors.toList());

        return DashboardStatsDTO.builder()
                .totalEmployees(total)
                .activeEmployees(active)
                .inactiveEmployees(inactive)
                .onLeaveEmployees(onLeave)
                .departmentCount(departments.size())
                .avgSalary(avgSalary != null ? avgSalary.setScale(2, RoundingMode.HALF_UP) : BigDecimal.ZERO)
                .departmentBreakdown(breakdown)
                .build();
    }
}
