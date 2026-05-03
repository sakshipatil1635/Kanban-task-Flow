import { Component, inject, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BoardService } from '../../core/services/board.service';
import { TeamService } from '../../core/services/team.service';
import { ActivityService } from '../../core/services/activity.service';
import { AuthService } from '../../core/services/auth.service';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard', standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html', styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements AfterViewInit {
  @ViewChild('pieChart') pieChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('barChart') barChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('lineChart') lineChartRef!: ElementRef<HTMLCanvasElement>;

  board = inject(BoardService); teams = inject(TeamService);
  activity = inject(ActivityService); auth = inject(AuthService);
  greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  })();

  stats = this.board.getStats();
  logs = this.activity.getLogs().slice(0,10);
  recentTasks = this.board.tasks().slice(-5).reverse();
  statCards = [
    { label:'Total Tasks', value: this.stats.total, icon:'assignment', color:'#0ea5a4' },
    { label:'Completed', value: this.stats.completed, icon:'check_circle', color:'#10b981' },
    { label:'In Progress', value: this.stats.inProgress, icon:'pending', color:'#f97316' },
    { label:'Overdue', value: this.stats.overdue, icon:'warning', color:'#ef4444' },
  ];

  ngAfterViewInit() {
    setTimeout(() => { this.createPieChart(); this.createBarChart(); this.createLineChart(); }, 100);
  }

  private createPieChart() {
    const ctx = this.pieChartRef?.nativeElement; if (!ctx) return;
    new Chart(ctx, { type:'doughnut', data: { labels:['Backlog','To Do','In Progress','Testing','Done'],
      datasets:[{ data: Object.values(this.stats.byStatus), backgroundColor:['#64748b','#3b82f6','#f97316','#8b5cf6','#10b981'], borderWidth:0 }] },
      options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom', labels:{ color:'#9ca3af', padding:16 } } } }
    });
  }

  private createBarChart() {
    const ctx = this.barChartRef?.nativeElement; if (!ctx) return;
    new Chart(ctx, { type:'bar', data: {
      labels: this.teams.teams().map(t=>t.name),
      datasets:[{ label:'Tasks', data: this.teams.teams().map(t=>this.board.tasks().filter(tk=>tk.teamId===t.id).length),
        backgroundColor:['#0ea5a4','#2563eb','#f97316','#8b5cf6'], borderRadius:{topLeft:8,topRight:8,bottomLeft:0,bottomRight:0}, borderSkipped:'bottom' }] },
      options: { responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ display:false }, tooltip:{ backgroundColor:'rgba(17,24,39,0.9)', padding:10, cornerRadius:8 } },
        scales:{ y:{ grid:{color:'rgba(156,163,175,0.08)'}, ticks:{color:'#9ca3af', font:{size:11}}, border:{dash:[4,4]} },
                 x:{ grid:{display:false}, ticks:{color:'#9ca3af', font:{size:11}} } } }
    });
  }

  private createLineChart() {
    const ctx = this.lineChartRef?.nativeElement; if (!ctx) return;
    new Chart(ctx, { type:'line', data: { labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets:[
        { label:'Completed', data:[2,4,3,5,4,6,8], borderColor:'#0ea5a4', backgroundColor:'rgba(14,165,164,0.1)', fill:true, tension:0.4 },
        { label:'Created', data:[3,5,4,6,5,7,9], borderColor:'#2563eb', backgroundColor:'rgba(37,99,235,0.1)', fill:true, tension:0.4 }
      ] },
      options: { responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ labels:{ color:'#9ca3af' } } },
        scales:{ y:{ grid:{color:'rgba(156,163,175,0.1)'}, ticks:{color:'#9ca3af'} }, x:{ grid:{display:false}, ticks:{color:'#9ca3af'} } } }
    });
  }

  getPriorityClass(p: string) {
    const map: Record<string,string> = { low:'priority-low', medium:'priority-medium', high:'priority-high', critical:'priority-critical' };
    return map[p]||'priority-low';
  }
  getMember(id?: string) { return id ? this.teams.getMemberById(id) : undefined; }
}
