import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import User from "../models/user.js"

const Post = sequelize.define('Post', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [5, 100],
    },
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [10, 1000],
    },
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'posts',
  timestamps: true,
});

// Association
Post.belongsTo(User, { foreignKey: 'userId' });

export default Post;
