import { Request, Response } from "express";
import { TaskService } from "../service/task-service";
import { AuthenticatedRequest } from "../utils/fn/types/authenticateuser";
import { STATUS_CODES } from "../utils/fn/constant";

export class TaskController {
  static async create(
    req: Request,
    res: Response
  ): Promise<void> {
     const userReq = req as AuthenticatedRequest;
     if(userReq.user.userId){
        console.log("user id null", userReq.user.userId)
     }
    const task = await TaskService.createTask(
      userReq.user.userId,
      req.body
    );
    res.status(STATUS_CODES.CREATED).json(task);
  }

  static async getAll(req: Request,res: Response): Promise<void> {
    const {
      page = "1",
      limit = "10",
      status,
      priority,
      sortBy,
      order,
    } = req.query;
    const userReq = req as AuthenticatedRequest;

    const result = await TaskService.getTasks({
      userId: userReq.user.userId,
      page: Number(page),
      limit: Number(limit),
      status: status as any,
      priority: priority as any,
      sortBy: sortBy as any,
      order: order as any,
    });

    res.json({
      total: result.count,
      page: Number(page),
      tasks: result.rows,
    });
  }

  static async getOne(req: Request, res: Response): Promise<void> {
    const id=Number(req.params.id);
    const userReq = req as AuthenticatedRequest;
    const task = await TaskService.getTaskById(id,userReq.user.userId
    );

    if (!task) {
      res.status(STATUS_CODES.BAD_REQUEST).json({ message: "Task not found" });
      return;
    }

    res.json(task);
  }

  static async update(req: Request,res: Response): Promise<void> {
     const userReq = req as AuthenticatedRequest;
    const task = await TaskService.updateTask(Number(req.params.id),userReq.user.userId,req.body);

    if (!task) {
      res.status(STATUS_CODES.BAD_REQUEST).json({ message: "Task not found" });
      return;
    }

    res.json(task);
  }

  static async deleteTask(req: Request,res: Response): Promise<void> {
   const userReq = req as AuthenticatedRequest;
    const success = await TaskService.deleteTask(Number(req.params.id),userReq.user.userId
    );

    if (!success) {
      res.status(STATUS_CODES.BAD_REQUEST).json({ message: "Task not found" });
      return;
    }

    res.status(STATUS_CODES.NO_CONTENT).send();
  }
}
