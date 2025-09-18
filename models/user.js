// models/usermodel.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const User = sequelize.define(
  'User',
  {
    id:{
      type:DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false, 
  },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [3, 30],
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 18,
      },
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: true, // 👈 TEMPORARY
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: true, // 👈 TEMPORARY
    },
  },
  {
    tableName: 'users',
    timestamps: true,
  }
);



export default User;
