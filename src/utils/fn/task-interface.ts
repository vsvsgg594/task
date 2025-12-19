
export enum TaskPriority {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
}
export enum TaskStatus {
  PENDING = "Pending",
  IN_PROGRESS = "In Progress",
  DONE = "Done",
}

export interface TaskAttributes {
  id: number;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface GetTasksOptions {
  userId: string;
  page: number;
  limit: number;
  status?: TaskStatus;
  priority?: TaskPriority;
  sortBy?: "priority" | "createdAt";
  order?: "ASC" | "DESC";
}
