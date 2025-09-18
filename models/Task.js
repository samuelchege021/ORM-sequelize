// models/Task.js
import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Task extends Model {
    static associate(models) {
      // Define Task belongsTo creator and assignee (both are Users)
      Task.belongsTo(models.User, { foreignKey: 'creator_id', as: 'creator' });
      Task.belongsTo(models.User, { foreignKey: 'assignee_id', as: 'assignee' });
    }
  }

  Task.init({
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    creator_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    assignee_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Task',
  });

  return Task;
};
