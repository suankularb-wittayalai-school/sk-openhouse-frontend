export type Competition = {
  id?: string;
  created_at?: string;
  name: string;
  description: string;
  max_per_institution: number;
  max_teams: number;
  team_size: number;
};
