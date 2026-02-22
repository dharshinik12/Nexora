package com.nexora.dashboard.repository;

import com.nexora.dashboard.entity.Employee;
import com.nexora.dashboard.enums.EmployeeStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long>, JpaSpecificationExecutor<Employee> {

    Page<Employee> findByTenantId(Long tenantId, Pageable pageable);

    Optional<Employee> findByIdAndTenantId(Long id, Long tenantId);

    long countByTenantId(Long tenantId);

    long countByTenantIdAndStatus(Long tenantId, EmployeeStatus status);

    @Query("SELECT DISTINCT e.department FROM Employee e WHERE e.tenant.id = :tenantId")
    List<String> findDistinctDepartmentsByTenantId(@Param("tenantId") Long tenantId);

    @Query("SELECT AVG(e.salary) FROM Employee e WHERE e.tenant.id = :tenantId")
    BigDecimal findAvgSalaryByTenantId(@Param("tenantId") Long tenantId);

    @Query("SELECT e.department, COUNT(e), AVG(e.salary) FROM Employee e WHERE e.tenant.id = :tenantId GROUP BY e.department")
    List<Object[]> findDepartmentStatsByTenantId(@Param("tenantId") Long tenantId);
}
