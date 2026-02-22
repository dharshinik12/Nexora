import { Component, Input, OnChanges, SimpleChanges, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
    selector: 'app-salary-chart',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="card">
      <h3 class="text-lg font-semibold text-slate-900 mb-4">Average Salary by Department</h3>
      <div class="relative" style="height: 300px">
        <canvas #chartCanvas></canvas>
      </div>
    </div>
  `,
})
export class SalaryChartComponent implements AfterViewInit, OnChanges {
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

        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.departments.map(d => d.department),
                datasets: [{
                    label: 'Avg Salary (₹)',
                    data: this.departments.map(d => d.avgSalary),
                    backgroundColor: 'rgba(99, 102, 241, 0.15)',
                    borderColor: '#6366f1',
                    borderWidth: 2,
                    borderRadius: 8,
                    hoverBackgroundColor: 'rgba(99, 102, 241, 0.3)',
                }],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', size: 13 },
                        bodyFont: { family: 'Inter', size: 12 },
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: (ctx) => ` ₹${(ctx.parsed.x ?? 0).toLocaleString()}`,
                        },
                    },
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: {
                            font: { family: 'Inter', size: 12 },
                            callback: (value) => '₹' + Number(value).toLocaleString(),
                        },
                    },
                    y: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 13, weight: 500 as const } },
                    },
                },
                animation: { duration: 800 },
            },
        });
    }

    private updateChart(): void {
        if (!this.chart) {
            this.createChart();
            return;
        }
        this.chart.data.labels = this.departments.map(d => d.department);
        this.chart.data.datasets[0].data = this.departments.map(d => d.avgSalary);
        this.chart.update();
    }
}
