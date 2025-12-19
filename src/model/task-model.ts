import {
  DataTypes,
  Model,
  Optional,
} from "sequelize";
import { TaskAttributes, TaskPriority, TaskStatus } from "../utils/fn/task-interface";
import sequelize from "../database/db-config";

export interface TaskCreationAttributes
  extends Optional<TaskAttributes, "id" | "description" | "createdAt" | "updatedAt"> {}

export class Task
  extends Model<TaskAttributes, TaskCreationAttributes>
  implements TaskAttributes
{
  public id!: number;
  public title!: string;
  public description?: string;
  public priority!: TaskPriority;
  public status!: TaskStatus;
  public userId!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Task.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },

      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },

      priority: {
        type: DataTypes.ENUM(...Object.values(TaskPriority)),
        allowNull: false,
        defaultValue: TaskPriority.MEDIUM,
      },

      status: {
        type: DataTypes.ENUM(...Object.values(TaskStatus)),
        allowNull: false,
        defaultValue: TaskStatus.PENDING,
      },

      userId: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
    },
    {
      sequelize,
      tableName: "tasks",
      timestamps: true,
    }
)
  
