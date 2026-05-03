import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamService } from '../../core/services/team.service';
import { BoardService } from '../../core/services/board.service';
import { NotificationService } from '../../core/services/notification.service';
import { ActivityService } from '../../core/services/activity.service';

@Component({
  selector: 'app-teams', standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teams.component.html', styleUrl: './teams.component.css'
})
export class TeamsComponent {
  teamSvc = inject(TeamService);
  board = inject(BoardService);
  notify = inject(NotificationService);
  activity = inject(ActivityService);

  showCreateTeam = signal(false);
  showAddMember = signal(false);
  addMemberTeamId = signal('');
  selectedTeamId = signal<string | null>(null);

  // Plain objects — no inline spread in templates
  teamName = signal('');
  teamDescription = signal('');
  teamColor = signal('#0ea5a4');
  teamIcon = signal('🚀');

  memberName = signal('');
  memberEmail = signal('');
  memberRole = signal('');

  icons = ['🚀','💻','⚙️','🎨','🧪','📊','🔒','🌐','📱','🎯'];
  colors = ['#0ea5a4','#2563eb','#f97316','#8b5cf6','#10b981','#ec4899','#ef4444','#f59e0b'];

  toggleCreateTeam() { this.showCreateTeam.update(v => !v); }

  setTeamColor(c: string) { this.teamColor.set(c); }
  setTeamIcon(i: string) { this.teamIcon.set(i); }

  createTeam() {
    if (!this.teamName().trim()) return;
    const team = this.teamSvc.createTeam(this.teamName(), this.teamDescription(), this.teamColor(), this.teamIcon());
    this.notify.success('Team "' + team.name + '" created!');
    this.activity.log('Created team', 'team', team.id, team.name);
    this.showCreateTeam.set(false);
    this.teamName.set(''); this.teamDescription.set('');
    this.teamColor.set('#0ea5a4'); this.teamIcon.set('🚀');
  }

  deleteTeam(id: string, name: string) {
    if (!confirm('Delete team "' + name + '"?')) return;
    this.teamSvc.deleteTeam(id);
    this.notify.error('Team "' + name + '" deleted');
    if (this.selectedTeamId() === id) this.selectedTeamId.set(null);
  }

  openAddMember(teamId: string) {
    this.addMemberTeamId.set(teamId);
    this.memberName.set(''); this.memberEmail.set(''); this.memberRole.set('');
    this.showAddMember.set(true);
  }

  closeAddMember() { this.showAddMember.set(false); }

  addMember() {
    if (!this.memberName().trim() || !this.memberEmail().trim()) return;
    const member = this.teamSvc.addMember(this.memberName(), this.memberEmail(), this.memberRole(), this.addMemberTeamId());
    this.notify.success(member.name + ' added to team!');
    this.showAddMember.set(false);
  }

  removeMember(memberId: string, name: string) {
    if (!confirm('Remove ' + name + '?')) return;
    this.teamSvc.removeMember(memberId);
    this.notify.error(name + ' removed');
  }

  getTeamMembers(teamId: string) { return this.teamSvc.members().filter(m => m.teamId === teamId); }
  getTeamTaskCount(teamId: string) { return this.board.tasks().filter(t => t.teamId === teamId).length; }
  selectTeam(id: string) { this.selectedTeamId.update(v => v === id ? null : id); }
  stopProp(e: Event) { e.stopPropagation(); }
}
