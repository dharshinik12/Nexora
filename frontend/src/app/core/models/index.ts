// === ENUMS ===
export type RoleName = 'ADMIN' | 'MANAGER' | 'EMPLOYEE';
export type EmployeeStatus = 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';

// === TENANT ===
export interface Tenant {
    id: number;
    name: string;
    domain: string;
    plan: string;
    active: boolean;
}

// === USER ===
export interface User {
    id: number;
    name: string;
    email: string;
    role: RoleName;
    tenantId: number;
    tenantName: string;
    active: boolean;
}

// === AUTH ===
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    tenantId: number;
}

export interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    user: User;
}

// === EMPLOYEE ===
export interface Employee {
    id: number;
    name: string;
    department: string;
    designation: string;
    salary: number;
    joiningDate: string;
    status: EmployeeStatus;
    tenantId: number;
    tenantName: string;
    version: number;
}

export interface EmployeeRequest {
    name: string;
    department: string;
    designation: string;
    salary: number;
    joiningDate: string;
    status: EmployeeStatus;
}

// === DASHBOARD ===
export interface DashboardStats {
    totalEmployees: number;
    activeEmployees: number;
    inactiveEmployees: number;
    onLeaveEmployees: number;
    departmentCount: number;
    avgSalary: number;
    departmentBreakdown: DeptStat[];
}

export interface DeptStat {
    department: string;
    count: number;
    avgSalary: number;
}

// === PAGINATION ===
export interface PageResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
    first: boolean;
    last: boolean;
}

export interface PageRequest {
    page: number;
    size: number;
    sort: string;
    direction: 'asc' | 'desc';
}

// === FILTERS ===
export interface EmployeeFilters {
    department?: string;
    status?: EmployeeStatus;
    name?: string;
    minSalary?: number;
    maxSalary?: number;
    fromDate?: string;
    toDate?: string;
}

// === SIDEBAR MENU ===
export interface MenuItem {
    label: string;
    icon: string;
    route: string;
    roles: RoleName[];
}
