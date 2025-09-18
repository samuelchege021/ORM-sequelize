import sequelize from '../config/db.js';
import { DataTypes } from 'sequelize'
// const sequelize = new Sequelize('sqlite::memory:');

const Student = sequelize.define('Student', {


  id:{
    type:DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    allowNull: false,
},
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
  },
  
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
});





export default Student
