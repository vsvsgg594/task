import { Op } from "sequelize";
import { Task } from "../model/task-model";
import { GetTasksOptions } from "../utils/fn/task-interface";


export class TaskService {
  static async createTask(userId: string, data: any) {
    return Task.create({ ...data, userId });
  }

  static async getTasks(options: GetTasksOptions) {
    const {
      userId,
      page,
      limit,
      status,
      priority,
      sortBy = "createdAt",
      order = "DESC",
    } = options;

    const where: any = { userId };
    if (status) where.status = status;
    if (priority) where.priority = priority;

    const offset = (page - 1) * limit;

    return Task.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortBy, order]],
    });
  }

  static async getTaskById(taskId: number, userId: string) {
    return Task.findOne({
      where: { id: taskId, userId },
    });
  }

  static async updateTask(taskId: number, userId: string, data: any) {
    const task = await this.getTaskById(taskId, userId);
    if (!task) return null;

    return task.update(data);
  }

  static async deleteTask(taskId: number, userId: string) {
  if (!taskId || !userId) throw new Error("Invalid taskId or userId");

  const task = await Task.findOne({ where: { id: taskId, userId } });
  if (!task) return null; 

  await task.destroy();
  return true;
}
}
