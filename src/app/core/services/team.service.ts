import { Injectable, signal } from '@angular/core';
import { StorageService } from './storage.service';
import { Team, Member } from '../models/team.model';

@Injectable({ providedIn: 'root' })
export class TeamService {
  teams = signal<Team[]>([]);
  members = signal<Member[]>([]);

  constructor(private storage: StorageService) {
    this.loadData();
    if (this.teams().length === 0) this.initDefaults();
  }

  private loadData() {
    this.teams.set(this.storage.get<Team[]>('ktf_teams') || []);
    this.members.set(this.storage.get<Member[]>('ktf_members') || []);
  }

  private saveTeams() { this.storage.set('ktf_teams', this.teams()); }
  private saveMembers() { this.storage.set('ktf_members', this.members()); }

  private initDefaults() {
    const defaultTeams: Team[] = [
      { id: 't1', name: 'Frontend', description: 'Frontend developers', color: '#0ea5a4', icon: '💻', memberIds: ['m1','m2'], createdAt: new Date().toISOString() },
      { id: 't2', name: 'Backend', description: 'Backend engineers', color: '#2563eb', icon: '⚙️', memberIds: ['m3','m4'], createdAt: new Date().toISOString() },
      { id: 't3', name: 'UI/UX', description: 'Design team', color: '#f97316', icon: '🎨', memberIds: ['m5'], createdAt: new Date().toISOString() },
      { id: 't4', name: 'Testing', description: 'QA engineers', color: '#8b5cf6', icon: '🧪', memberIds: ['m6'], createdAt: new Date().toISOString() },
    ];
    const defaultMembers: Member[] = [
      { id: 'm1', name: 'Alice Johnson', email: 'alice@ktf.com', role: 'Lead Dev', avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=0ea5a4&color=fff', teamId: 't1', joinedAt: new Date().toISOString() },
      { id: 'm2', name: 'Bob Smith', email: 'bob@ktf.com', role: 'Dev', avatar: 'https://ui-avatars.com/api/?name=Bob+Smith&background=2563eb&color=fff', teamId: 't1', joinedAt: new Date().toISOString() },
      { id: 'm3', name: 'Carol White', email: 'carol@ktf.com', role: 'Backend Lead', avatar: 'https://ui-avatars.com/api/?name=Carol+White&background=f97316&color=fff', teamId: 't2', joinedAt: new Date().toISOString() },
      { id: 'm4', name: 'Dan Brown', email: 'dan@ktf.com', role: 'DevOps', avatar: 'https://ui-avatars.com/api/?name=Dan+Brown&background=8b5cf6&color=fff', teamId: 't2', joinedAt: new Date().toISOString() },
      { id: 'm5', name: 'Eva Martinez', email: 'eva@ktf.com', role: 'Designer', avatar: 'https://ui-avatars.com/api/?name=Eva+Martinez&background=ec4899&color=fff', teamId: 't3', joinedAt: new Date().toISOString() },
      { id: 'm6', name: 'Frank Lee', email: 'frank@ktf.com', role: 'QA Lead', avatar: 'https://ui-avatars.com/api/?name=Frank+Lee&background=10b981&color=fff', teamId: 't4', joinedAt: new Date().toISOString() },
    ];
    this.teams.set(defaultTeams);
    this.members.set(defaultMembers);
    this.saveTeams();
    this.saveMembers();
  }

  createTeam(name: string, description: string, color: string, icon: string): Team {
    const team: Team = { id: crypto.randomUUID(), name, description, color, icon, memberIds: [], createdAt: new Date().toISOString() };
    this.teams.update(t => [...t, team]);
    this.saveTeams();
    return team;
  }

  deleteTeam(id: string) {
    this.teams.update(t => t.filter(x => x.id !== id));
    this.saveTeams();
  }

  addMember(name: string, email: string, role: string, teamId: string): Member {
    const member: Member = {
      id: crypto.randomUUID(), name, email, role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0ea5a4&color=fff`,
      teamId, joinedAt: new Date().toISOString()
    };
    this.members.update(m => [...m, member]);
    this.teams.update(teams => teams.map(t => t.id === teamId ? { ...t, memberIds: [...t.memberIds, member.id] } : t));
    this.saveMembers();
    this.saveTeams();
    return member;
  }

  removeMember(memberId: string) {
    const member = this.members().find(m => m.id === memberId);
    this.members.update(m => m.filter(x => x.id !== memberId));
    if (member) {
      this.teams.update(teams => teams.map(t => ({ ...t, memberIds: t.memberIds.filter(id => id !== memberId) })));
      this.saveTeams();
    }
    this.saveMembers();
  }

  getMemberById(id: string): Member | undefined {
    return this.members().find(m => m.id === id);
  }

  getTeamById(id: string): Team | undefined {
    return this.teams().find(t => t.id === id);
  }
}
