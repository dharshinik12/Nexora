package com.nexora.dashboard.dto;

import lombok.*;
import java.math.BigDecimal;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardStatsDTO {
    private long totalEmployees;
    private long activeEmployees;
    private long inactiveEmployees;
    private long onLeaveEmployees;
    private int departmentCount;
    private BigDecimal avgSalary;
    private List<DeptStatDTO> departmentBreakdown;

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class DeptStatDTO {
        private String department;
        private long count;
        private BigDecimal avgSalary;
    }
}
