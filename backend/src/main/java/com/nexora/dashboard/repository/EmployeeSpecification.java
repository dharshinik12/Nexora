package com.nexora.dashboard.repository;

import com.nexora.dashboard.entity.Employee;
import com.nexora.dashboard.enums.EmployeeStatus;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.time.LocalDate;

public class EmployeeSpecification {

    public static Specification<Employee> hasTenant(Long tenantId) {
        return (root, query, cb) -> cb.equal(root.get("tenant").get("id"), tenantId);
    }

    public static Specification<Employee> hasDepartment(String department) {
        return (root, query, cb) -> {
            if (department == null || department.isBlank())
                return null;
            return cb.equal(root.get("department"), department);
        };
    }

    public static Specification<Employee> hasStatus(EmployeeStatus status) {
        return (root, query, cb) -> {
            if (status == null)
                return null;
            return cb.equal(root.get("status"), status);
        };
    }

    public static Specification<Employee> hasDesignation(String designation) {
        return (root, query, cb) -> {
            if (designation == null || designation.isBlank())
                return null;
            return cb.equal(root.get("designation"), designation);
        };
    }

    public static Specification<Employee> nameLike(String name) {
        return (root, query, cb) -> {
            if (name == null || name.isBlank())
                return null;
            return cb.like(cb.lower(root.get("name")), "%" + name.toLowerCase() + "%");
        };
    }

    public static Specification<Employee> salaryBetween(BigDecimal min, BigDecimal max) {
        return (root, query, cb) -> {
            if (min == null && max == null)
                return null;
            if (min != null && max != null)
                return cb.between(root.get("salary"), min, max);
            if (min != null)
                return cb.greaterThanOrEqualTo(root.get("salary"), min);
            return cb.lessThanOrEqualTo(root.get("salary"), max);
        };
    }

    public static Specification<Employee> joiningDateBetween(LocalDate from, LocalDate to) {
        return (root, query, cb) -> {
            if (from == null && to == null)
                return null;
            if (from != null && to != null)
                return cb.between(root.get("joiningDate"), from, to);
            if (from != null)
                return cb.greaterThanOrEqualTo(root.get("joiningDate"), from);
            return cb.lessThanOrEqualTo(root.get("joiningDate"), to);
        };
    }
}
