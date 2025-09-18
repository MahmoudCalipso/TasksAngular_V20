export type EnumPriority = 'Low'|'Medium'|'High';
export type EnumStatus = 'New'|'InProgress'|'Completed'|'Archived';

export interface TasksDto {
  Id: string;
  Title?: string;
  Description?: string;
  CreatedAt: string;
  DueDate: string;
  Priority: EnumPriority;
  Status: EnumStatus;
  IsOverdue: boolean;
  DaysUntilDue: number;
}

export interface CreateTasksDto {
  Title: string;
  Description?: string;
  DueDate: string; // ISO string
  Priority?: EnumPriority;
  Status?: EnumStatus;
}

export interface UpdateTasksDto {
  Title: string;
  Description?: string;
  DueDate: string;
  Priority?: EnumPriority;
  Status?: EnumStatus;
}

export interface TasksListDto {
  Tasks?: TasksDto[];
  TotalCount: number;
  PageSize: number;
  CurrentPage: number;
}
