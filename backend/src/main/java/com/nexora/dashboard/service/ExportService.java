package com.nexora.dashboard.service;

import com.nexora.dashboard.entity.Employee;
import com.nexora.dashboard.repository.EmployeeRepository;
import com.nexora.dashboard.repository.EmployeeSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExportService {

    private final EmployeeRepository employeeRepository;

    public String exportEmployeesToCsv(Long tenantId, String department, String status) {
        Specification<Employee> spec = EmployeeSpecification.hasTenant(tenantId);
        if (department != null && !department.isBlank()) {
            spec = spec.and(EmployeeSpecification.hasDepartment(department));
        }
        if (status != null && !status.isBlank()) {
            spec = spec.and(EmployeeSpecification.hasStatus(
                    com.nexora.dashboard.enums.EmployeeStatus.valueOf(status)));
        }

        List<Employee> employees = employeeRepository.findAll(spec);

        StringWriter sw = new StringWriter();
        PrintWriter pw = new PrintWriter(sw);

        // CSV Header
        pw.println("ID,Name,Department,Designation,Salary,Joining Date,Status");

        // CSV Rows
        for (Employee e : employees) {
            pw.printf("%d,\"%s\",\"%s\",\"%s\",%.2f,%s,%s%n",
                    e.getId(),
                    e.getName().replace("\"", "\"\""),
                    e.getDepartment().replace("\"", "\"\""),
                    e.getDesignation().replace("\"", "\"\""),
                    e.getSalary(),
                    e.getJoiningDate(),
                    e.getStatus());
        }

        pw.flush();
        return sw.toString();
    }
}
