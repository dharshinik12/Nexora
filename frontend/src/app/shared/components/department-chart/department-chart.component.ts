import { Component, Input, OnChanges, SimpleChanges, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
    selector: 'app-department-chart',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="card">
      <h3 class="text-lg font-semibold text-slate-900 mb-4">Employee Distribution by Department</h3>
      <div class="relative" style="height: 300px">
        <canvas #chartCanvas></canvas>
      </div>
    </div>
  `,
})
export class DepartmentChartComponent implements AfterViewInit, OnChanges {
    @Input() departments: { department: string; count: number; avgSalary: number }[] = [];
    @ViewChild('chartCanvas') chartRef!: ElementRef<HTMLCanvasElement>;

    private chart: Chart | null = null;

    ngAfterViewInit(): void {
        this.createChart();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['departments'] && this.chart) {
            this.updateChart();
        }
    }

    private createChart(): void {
        if (!this.chartRef?.nativeElement || !this.departments.length) return;

        const ctx = this.chartRef.nativeElement.getContext('2d');
        if (!ctx) return;

        const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];

        this.chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: this.departments.map(d => d.department),
                datasets: [{
                    data: this.departments.map(d => d.count),
                    backgroundColor: colors.slice(0, this.departments.length),
                    borderWidth: 0,
                    hoverOffset: 8,
                }],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            font: { family: 'Inter', size: 13 },
                            padding: 16,
                            usePointStyle: true,
                            pointStyleWidth: 10,
                        },
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', size: 13 },
                        bodyFont: { family: 'Inter', size: 12 },
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: (ctx) => {
                                const dept = this.departments[ctx.dataIndex];
                                return ` ${dept.count} employees (Avg: ₹${dept.avgSalary.toLocaleString()})`;
                            },
                        },
                    },
                },
                cutout: '65%',
                animation: {
                    animateScale: true,
                    duration: 800,
                },
            },
        });
    }

    private updateChart(): void {
        if (!this.chart) {
            this.createChart();
            return;
        }
        const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];
        this.chart.data.labels = this.departments.map(d => d.department);
        this.chart.data.datasets[0].data = this.departments.map(d => d.count);
        this.chart.data.datasets[0].backgroundColor = colors.slice(0, this.departments.length);
        this.chart.update();
    }
}
