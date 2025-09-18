import { DataTypes } from "sequelize";
import connectDB from "../config/db.js";
import TasksCategory from "./tasksPlannerCategory.js";
import User from "./user.js"; 
import Teams from "./tasksPlannerTeams.js";

const sequelize = await connectDB();

const Tasks = sequelize.define("Tasks", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  product_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  task_title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  subtasks: {
    type: DataTypes.STRING,
  },
  description: {
    type: DataTypes.STRING,
  },
  creator_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
  },
  assignee_id: {
    type: DataTypes.BIGINT,
  },
  task_category_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: TasksCategory, key: "id" },
  },
  start: {
    type: DataTypes.DATE,
  },
  end: {
    type: DataTypes.DATE,
  },
  priority: {
    type: DataTypes.ENUM("low", "medium", "high"),
    defaultValue: "low",
  },
  status: {
    type: DataTypes.ENUM("Pending", "In Progress", "Completed", "Overdue"),
    defaultValue: "Pending",
  },
  team_id: {
    type: DataTypes.INTEGER,
    references: { model: Teams, key: "id" },
  },
  created_at: {
    type: DataTypes.DATE,
  },
  updated_at: {
    type: DataTypes.DATE,
  },
}, {
  tableName: "tasks_planner",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
});

// 🔁 Relationships
Tasks.belongsTo(TasksCategory, { foreignKey: "task_category_id", as: "category" });
Tasks.belongsTo(User, { foreignKey: "creator_id", as: "creator" });
Tasks.belongsTo(User, { foreignKey: "assignee_id", as: "assignee" });
Tasks.belongsTo(Teams, { foreignKey: "team_id", as: "team" });

export default Tasks;
