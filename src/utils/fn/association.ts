import { Task } from "../../model/task-model";
import User from "../../model/user-model";

export const defineAssociations =()=>{
    User.hasMany(Task, { foreignKey: "userId" });
   Task.belongsTo(User, { foreignKey: "userId" });
}