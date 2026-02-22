package com.nexora.dashboard.dto;

import com.nexora.dashboard.enums.RoleName;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private RoleName role;
    private Long tenantId;
    private String tenantName;
    private Boolean active;
}
