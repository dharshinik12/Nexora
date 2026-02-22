import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'statusBadge', standalone: true })
export class StatusBadgePipe implements PipeTransform {
    transform(status: string): string {
        switch (status) {
            case 'ACTIVE': return 'badge-active';
            case 'INACTIVE': return 'badge-inactive';
            case 'ON_LEAVE': return 'badge-on-leave';
            default: return 'badge-employee';
        }
    }
}

@Pipe({ name: 'roleBadge', standalone: true })
export class RoleBadgePipe implements PipeTransform {
    transform(role: string): string {
        switch (role) {
            case 'ADMIN': return 'badge-admin';
            case 'MANAGER': return 'badge-manager';
            case 'EMPLOYEE': return 'badge-employee';
            default: return 'badge-employee';
        }
    }
}

@Pipe({ name: 'truncate', standalone: true })
export class TruncatePipe implements PipeTransform {
    transform(value: string, limit: number = 25): string {
        if (!value) return '';
        return value.length > limit ? value.substring(0, limit) + '...' : value;
    }
}
