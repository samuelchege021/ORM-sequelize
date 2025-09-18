import sequelize from '../config/db.js';
import { DataTypes } from 'sequelize';
import Student from './student.js';
import Course from './course.js';

const Enrollment = sequelize.define('Enrollment', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    allowNull: false,
  },
  enrolledDate: {
    type: DataTypes.DATE,
    allowNull: false,
    validate: {
      isDate: true,
      notNull: { msg: 'Enrolled date is required' },
    },
  },
  studentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Student,
      key: 'id',
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  },
  courseId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Course,
      key: 'id',
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  },
  grade: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isIn: {
        args: [['A', 'B', 'C', 'D', 'F', 'Incomplete']],
        msg: 'Grade must be A, B, C, D, F or Incomplete',
      },
    },
  },
});

// Associations
Enrollment.belongsTo(Student, { foreignKey: 'studentId', as: 'student' });
Enrollment.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

export default Enrollment;
