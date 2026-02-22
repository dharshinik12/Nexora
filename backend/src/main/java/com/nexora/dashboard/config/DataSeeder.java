package com.nexora.dashboard.config;

import com.nexora.dashboard.entity.*;
import com.nexora.dashboard.enums.EmployeeStatus;
import com.nexora.dashboard.enums.RoleName;
import com.nexora.dashboard.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Random;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final TenantRepository tenantRepository;
    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (roleRepository.count() > 0) {
            log.info("Data already seeded. Skipping...");
            return;
        }

        log.info("Seeding initial data...");

        // Seed Roles
        Role adminRole = roleRepository.save(Role.builder().name(RoleName.ADMIN).build());
        Role managerRole = roleRepository.save(Role.builder().name(RoleName.MANAGER).build());
        Role employeeRole = roleRepository.save(Role.builder().name(RoleName.EMPLOYEE).build());
        log.info("Roles seeded: ADMIN, MANAGER, EMPLOYEE");

        // Seed Tenants
        Tenant acmeCorp = tenantRepository.save(Tenant.builder()
                .name("Acme Corporation").domain("acme.com").plan("ENTERPRISE").active(true).build());
        Tenant globexInc = tenantRepository.save(Tenant.builder()
                .name("Globex Inc").domain("globex.com").plan("PREMIUM").active(true).build());
        log.info("Tenants seeded: Acme Corporation, Globex Inc");

        // Seed Admin Users
        userRepository.save(User.builder()
                .name("Admin Acme").email("admin@acme.com")
                .password(passwordEncoder.encode("admin123"))
                .role(adminRole).tenant(acmeCorp).active(true).build());

        userRepository.save(User.builder()
                .name("Manager Acme").email("manager@acme.com")
                .password(passwordEncoder.encode("manager123"))
                .role(managerRole).tenant(acmeCorp).active(true).build());

        userRepository.save(User.builder()
                .name("Employee Acme").email("employee@acme.com")
                .password(passwordEncoder.encode("employee123"))
                .role(employeeRole).tenant(acmeCorp).active(true).build());

        userRepository.save(User.builder()
                .name("Admin Globex").email("admin@globex.com")
                .password(passwordEncoder.encode("admin123"))
                .role(adminRole).tenant(globexInc).active(true).build());
        log.info("Users seeded for both tenants");

        // Seed Employees
        seedEmployees(acmeCorp, 30);
        seedEmployees(globexInc, 20);
        log.info("Employees seeded: 30 for Acme, 20 for Globex");

        log.info("✅ Data seeding complete!");
    }

    private void seedEmployees(Tenant tenant, int count) {
        String[] departments = { "Engineering", "Marketing", "Sales", "HR", "Finance" };
        String[] designations = { "Junior Developer", "Senior Developer", "Team Lead", "Manager", "Analyst",
                "Designer", "Architect", "Coordinator", "Specialist", "Director" };
        String[] firstNames = { "Arun", "Priya", "Rahul", "Sneha", "Vikram", "Ananya", "Kiran", "Meera",
                "Arjun", "Divya", "Sanjay", "Kavitha", "Ravi", "Pooja", "Amit" };
        String[] lastNames = { "Sharma", "Patel", "Iyer", "Reddy", "Gupta", "Nair", "Singh", "Kumar",
                "Joshi", "Das", "Menon", "Rao", "Verma", "Pillai", "Desai" };
        EmployeeStatus[] statuses = { EmployeeStatus.ACTIVE, EmployeeStatus.ACTIVE, EmployeeStatus.ACTIVE,
                EmployeeStatus.INACTIVE, EmployeeStatus.ON_LEAVE };

        Random random = new Random(42); // deterministic seed

        for (int i = 0; i < count; i++) {
            String name = firstNames[random.nextInt(firstNames.length)] + " "
                    + lastNames[random.nextInt(lastNames.length)];
            String dept = departments[random.nextInt(departments.length)];
            String designation = designations[random.nextInt(designations.length)];
            BigDecimal salary = BigDecimal.valueOf(30000 + random.nextInt(120000)).setScale(2);
            LocalDate joiningDate = LocalDate.of(2020 + random.nextInt(5), 1 + random.nextInt(12),
                    1 + random.nextInt(28));
            EmployeeStatus status = statuses[random.nextInt(statuses.length)];

            employeeRepository.save(Employee.builder()
                    .name(name)
                    .department(dept)
                    .designation(designation)
                    .salary(salary)
                    .joiningDate(joiningDate)
                    .status(status)
                    .tenant(tenant)
                    .build());
        }
    }
}
