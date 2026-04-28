package com.nexora.dashboard.util;

import lombok.extern.slf4j.Slf4j;

/**
 * Holder for the current tenant ID in a ThreadLocal context.
 * Used for automated data isolation.
 */
@Slf4j
public class TenantContext {

    private static final ThreadLocal<Long> currentTenant = new ThreadLocal<>();

    public static void setCurrentTenant(Long tenantId) {
        log.debug("Setting tenant context: {}", tenantId);
        currentTenant.set(tenantId);
    }

    public static Long getCurrentTenant() {
        return currentTenant.get();
    }

    public static void clear() {
        log.debug("Clearing tenant context");
        currentTenant.remove();
    }
}
