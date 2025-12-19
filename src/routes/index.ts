import express from "express";
import userRouter from "./user-routes";
import taskRouter from "./task-routes";

const router=express.Router();

router.use("/api/user", userRouter);
router.use("/api/task",taskRouter);

export default router;