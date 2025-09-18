// const { Sequelize, DataTypes } = require('sequelize');
// const sequelize = new Sequelize('sqlite::memory:');
import sequelize from '../config/db.js';
import { DataTypes } from 'sequelize';

const Course = sequelize.define('Course', {
  id:{
    type:DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    allowNull: false,
},
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: { msg: 'Course title is required' },
      len: {
        args: [3, 100],
        msg: 'Title must be between 3 and 100 characters',
      },
    },
  },
  faculty: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Faculty is required' },
      len: {
        args: [3, 100],
        msg: 'Faculty must be between 3 and 100 characters',
      },
    },
  },
 
  

  unit: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      isInt: { msg: 'Unit must be a number' },
      min: 1,
      max: 10,
    },
  },
});




export default Course
