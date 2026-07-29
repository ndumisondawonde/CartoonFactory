export type ProjectStatus = "Running" | "Paused" | "Draft";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
}