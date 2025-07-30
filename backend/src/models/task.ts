// User model definition
export interface Task {
  taskId: string;
  licenseId: string;
  taskName: string;
  contents: string;
  template: boolean;
  taskOrder: number;
}
