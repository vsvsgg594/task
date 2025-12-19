import { TaskController } from "../controller/task-controller";
import {Router} from "express";
import {authMiddleware} from "../middleware/auth-middleware"

const router=Router();

router.post("/create", authMiddleware, TaskController.create);

router.get("/get", authMiddleware, TaskController.getAll);

router.put("/update/:id", authMiddleware, TaskController.update);

router.delete("/delete/:id",authMiddleware,TaskController.deleteTask);

router.get("/get-one/:id", authMiddleware,TaskController.getOne);

export default router;