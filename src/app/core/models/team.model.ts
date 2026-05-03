export interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  teamId: string;
  joinedAt: string;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  memberIds: string[];
  createdAt: string;
}
