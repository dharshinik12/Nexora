package com.nexora.dashboard.service;

import com.nexora.dashboard.entity.Tenant;
import com.nexora.dashboard.repository.TenantRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TenantService {

    private final TenantRepository tenantRepository;

    public List<Tenant> getAllTenants() {
        return tenantRepository.findAll();
    }

    public Tenant getTenantById(Long id) {
        return tenantRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Tenant not found with id: " + id));
    }

    public Tenant createTenant(Tenant tenant) {
        if (tenantRepository.findByDomain(tenant.getDomain()).isPresent()) {
            throw new IllegalArgumentException("Tenant with domain " + tenant.getDomain() + " already exists");
        }
        return tenantRepository.save(tenant);
    }

    public Tenant updateTenant(Long id, Tenant updated) {
        Tenant tenant = getTenantById(id);
        tenant.setName(updated.getName());
        tenant.setDomain(updated.getDomain());
        tenant.setPlan(updated.getPlan());
        tenant.setActive(updated.getActive());
        return tenantRepository.save(tenant);
    }
}
