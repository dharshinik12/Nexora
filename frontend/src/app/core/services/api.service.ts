import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
    LoginRequest, LoginResponse, RegisterRequest,
    Employee, EmployeeRequest, EmployeeFilters,
    PageResponse, DashboardStats, User
} from '../models';

@Injectable({ providedIn: 'root' })
export class ApiService {
    private baseUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    // === AUTH ===
    login(request: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.baseUrl}/auth/login`, request);
    }

    register(request: RegisterRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.baseUrl}/auth/register`, request);
    }

    refreshToken(refreshToken: string): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.baseUrl}/auth/refresh`, { refreshToken });
    }

    getCurrentUser(): Observable<User> {
        return this.http.get<User>(`${this.baseUrl}/auth/me`);
    }

    // === EMPLOYEES ===
    getEmployees(
        page: number = 0, size: number = 20,
        sort: string = 'id', direction: string = 'asc',
        filters?: EmployeeFilters
    ): Observable<PageResponse<Employee>> {
        let params = new HttpParams()
            .set('page', page.toString())
            .set('size', size.toString())
            .set('sort', sort)
            .set('direction', direction);

        if (filters) {
            if (filters.department) params = params.set('department', filters.department);
            if (filters.status) params = params.set('status', filters.status);
            if (filters.name) params = params.set('name', filters.name);
            if (filters.minSalary) params = params.set('minSalary', filters.minSalary.toString());
            if (filters.maxSalary) params = params.set('maxSalary', filters.maxSalary.toString());
            if (filters.fromDate) params = params.set('fromDate', filters.fromDate);
            if (filters.toDate) params = params.set('toDate', filters.toDate);
        }

        return this.http.get<PageResponse<Employee>>(`${this.baseUrl}/employees`, { params });
    }

    getEmployee(id: number): Observable<Employee> {
        return this.http.get<Employee>(`${this.baseUrl}/employees/${id}`);
    }

    createEmployee(employee: EmployeeRequest): Observable<Employee> {
        return this.http.post<Employee>(`${this.baseUrl}/employees`, employee);
    }

    updateEmployee(id: number, employee: EmployeeRequest): Observable<Employee> {
        return this.http.put<Employee>(`${this.baseUrl}/employees/${id}`, employee);
    }

    deleteEmployee(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/employees/${id}`);
    }

    // === DASHBOARD ===
    getDashboardStats(): Observable<DashboardStats> {
        return this.http.get<DashboardStats>(`${this.baseUrl}/dashboard/stats`);
    }

    // === USERS (Admin) ===
    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(`${this.baseUrl}/users`);
    }

    changeUserRole(userId: number, role: string): Observable<User> {
        return this.http.put<User>(`${this.baseUrl}/users/${userId}/role`, { role });
    }
}
