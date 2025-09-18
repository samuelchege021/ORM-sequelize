import { Sequelize, DataTypes } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';
import UserModel from './user.js';
import ProfileModel from './profile.js';
import PostModel from './post.js'; // if you have this

import StudentModel from './student.js';
import CourseModel from './course.js';
import EnrollmentModel from './Enrollment.js';
import TaskModel from './Task.js';



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ⚙️ Set up the Sequelize instance
const sequelize = new Sequelize('sequelize_app_db', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});

// ⛏ Initialize all models
const db = {};

db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.User = UserModel(sequelize, DataTypes);
db.Profile = ProfileModel(sequelize, DataTypes);
db.Post = PostModel(sequelize, DataTypes); // optional
db.Task = TaskModel(sequelize, DataTypes); // optional




db.Student = StudentModel(sequelize, DataTypes);
db.Course = CourseModel(sequelize, DataTypes);
db.Enrollment = EnrollmentModel(sequelize, DataTypes);


// 🔁 Apply associations
if (db.User.associate) db.User.associate(db);
if (db.Profile.associate) db.Profile.associate(db);
if (db.Post.associate) db.Post.associate(db); // optional
if (db.Task.associate) db.Task.associate(db); // optional








if (db.Student.associate) db.Student.associate(db);
if (db.Course.associate) db.Course.associate(db);
if (db.Enrollment.associate) db.Enrollment.associate(db); // optional


export default db;
