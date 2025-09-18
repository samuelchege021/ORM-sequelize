const { Sequelize, DataTypes } = require('sequelize');

// Use SQLite in-memory for testing
const sequelize = new Sequelize('sqlite::memory:');

// 1. Student model
const Student = sequelize.define('Student', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Student name is required' },
      len: [2, 50],
    },
  },
});

// 2. Course model
const Course = sequelize.define('Course', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: { msg: 'Course title is required' },
      len: [3, 100],
    },
  },
  faculty: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [3, 100],
    },
  },
  unit: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      isInt: true,
      min: 1,
      max: 10,
    },
  },
});

// 3. Enrollment model (join table)
const Enrollment = sequelize.define('Enrollment', {
  enrolledDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  grade: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isIn: [['A', 'B', 'C', 'D', 'F', 'Incomplete']],
    },
  },
});

// 4. Define relationships
Student.belongsToMany(Course, {
  through: Enrollment,
  foreignKey: 'studentId',
  as: 'courses',
});

Course.belongsToMany(Student, {
  through: Enrollment,
  foreignKey: 'courseId',
  as: 'students',
});

Enrollment.belongsTo(Student, { foreignKey: 'studentId' });
Enrollment.belongsTo(Course, { foreignKey: 'courseId' });

// 5. Sync and test
(async () => {
  await sequelize.sync({ force: true });

  // Create demo data
  const student = await Student.create({ name: 'Alice' });
  const course = await Course.create({ title: 'Mathematics', faculty: 'Science', unit: 3 });

  // Enroll student
  await Enrollment.create({
    studentId: student.id,
    courseId: course.id,
    enrolledDate: new Date(),
    grade: 'A',
  });

  // Fetch enrolled courses
  const result = await Student.findOne({
    where: { id: student.id },
    include: { model: Course, as: 'courses' },
  });

  console.log(JSON.stringify(result, null, 2));
})();
