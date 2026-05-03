import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../../layouts/footer/footer.component';

@Component({
  selector: 'app-landing', standalone: true,
  imports: [CommonModule, RouterLink, FooterComponent],
  templateUrl: './landing.component.html', styleUrl: './landing.component.css'
})
export class LandingComponent {
  features = [
    { icon: 'drag_indicator', title: 'Drag & Drop Workflow', desc: 'Effortlessly move tasks across columns with smooth drag-and-drop powered by Angular CDK.', color: '#0ea5a4' },
    { icon: 'group', title: 'Team Collaboration', desc: 'Assign tasks to team members, manage teams and track who is working on what in real-time.', color: '#2563eb' },
    { icon: 'track_changes', title: 'Smart Task Tracking', desc: 'Auto-generated task IDs, status tracking, and activity logs keep your workflow organized.', color: '#f97316' },
    { icon: 'flag', title: 'Priority Management', desc: 'Set Low, Medium, High, or Critical priorities to focus on what matters most.', color: '#8b5cf6' },
    { icon: 'bar_chart', title: 'Task Analytics', desc: 'Beautiful charts showing task completion trends, team productivity and status distribution.', color: '#10b981' },
    { icon: 'attach_file', title: 'PDF Attachments', desc: 'Attach PDF documents directly to tasks and access them from the task detail modal.', color: '#ec4899' },
  ];

  whyUs = [
    { icon: 'auto_awesome', title: 'Simple UI', desc: 'Clean, intuitive interface inspired by Trello and Jira, built for productivity.' },
    { icon: 'flash_on', title: 'Fast Performance', desc: 'Kanban Task Flow with signals for lightning-fast reactivity and zero unnecessary re-renders.' },
    { icon: 'people', title: 'Team Productivity', desc: 'Built-in team management and member assignment boosts collaboration.' },
    { icon: 'dashboard_customize', title: 'Flexible Boards', desc: 'Create unlimited boards, add custom columns and organize your workflow your way.' },
    { icon: 'storage', title: 'Secure Storage', desc: 'All data stored securely in localStorage — no backend needed, no data leaks.' },
  ];

  stats = [
    { value: '10K+', label: 'Tasks Managed' },
    { value: '500+', label: 'Teams Using It' },
    { value: '99.9%', label: 'Uptime' },
    { value: '4.9★', label: 'User Rating' },
  ];

  floatingTasks = [
    { id: 'TASK-001', title: 'Design System', priority: 'high', member: 'Alice' },
    { id: 'TASK-002', title: 'API Integration', priority: 'critical', member: 'Bob' },
    { id: 'TASK-003', title: 'User Testing', priority: 'medium', member: 'Eva' },
  ];
}
