



// import db from "../models/index.js";
// import post from "../models/post.js";

// const Student = db.Student;
// const Course = db.Course;


import Profile from '../models/profile.js'
import User from '../models/user.js'
import Post from '../models/post.js';
import Student from '../models/student.js';
import Course from '../models/course.js';

import Enrollment from '../models/Enrollment.js';
const createUserWithProfile = async (req, res) => {
  try {
    const { name, email, age, bio, avatar } = req.body;

    // Step 1: Create user
    const user = await User.create({ name, email, age });

    // Step 2: Create profile with the user's id
    const profile = await Profile.create({
      bio,
      avatar,
      userId: user.id,
    });

    return res.status(201).json({
      message: 'User created with profile',
      user,
      profile
    });
  } catch (error) {
    return res.status(400).json({ message: 'Error creating user', error });
  }
};
 



const getUserWithProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      where: { userId: req.params.id },
      include: User,
    });

    res.json(profile);
  } catch (err) {
    console.error('Error fetching profile:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};



 const createPost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    // Optionally: validate user existence
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const newPost = await Post.create({ title, content, userId });
    res.status(201).json(newPost);
  } catch (error) {
    console.error('Create Post Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get all posts
 const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({ include: User }); // Include user info
    res.json(posts);
  } catch (error) {
    console.error('Get All Posts Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get post by ID
 const getPostById = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, { include: User });
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.json(post);
  } catch (error) {
    console.error('Get Post Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};





// Get all posts by a specific user
const getPostsByUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const posts = await Post.findAll({
      where: { userId },
      include: User,
    });
    res.json(posts);
  } catch (error) {
    console.error('Get Posts By User Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};





 const createStudent = async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;

    const student = await Student.create({ firstName, lastName, email });

    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};



 const createCourse = async (req, res) => {
  try {
    const { title, faculty, unit } = req.body;
    const course = await Course.create({ title, faculty, unit });
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};






const createEnrollment = async (req, res) => {
  try {
    const { studentId, courseId, enrolledDate, grade } = req.body;

    // Check if student exists
    const student = await Student.findByPk(studentId);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    // Check if course exists
    const course = await Course.findByPk(courseId);
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      studentId,
      courseId,
      enrolledDate,
      grade,
    });

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

 const getEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.findAll({
      include: [
        {
          model: Student,
          as: "student",  // 👈 alias must match
          attributes: ["id", "firstName", "lastName", "email"],
        },
        {
          model: Course,
          as: "course",   // 👈 alias must match
          attributes: ["id", "title", "faculty", "unit"],
        },
      ],
    });

    res.json(enrollments);
  } catch (error) {
    console.error("❌ Error fetching enrollments:", error);
    res.status(500).json({ error: error.message });
  }
};





export {createUserWithProfile,getUserWithProfile,createPost,getAllPosts,getPostById,getPostsByUser,createStudent,createCourse,createEnrollment,getEnrollments}



























// // const enrollInCourse = async (req, res) => {
// //   const { studentId, courseId, enrolledDate, grade } = req.body;
// //   const student = await Student.findByPk(studentId);
// //   const course = await Course.findByPk(courseId);

// //   if (!student || !course) return res.status(404).json({ error: 'Student or Course not found' });

// //   await student.addCourse(course, { through: { enrolledDate, grade } });
// //   res.json({ message: 'Student enrolled in course successfully' });
// // };





//  const enrollInCourse = async (req, res) => {
//   try {
//     const { studentId, course, enrolledDate, grade } = req.body;

//     // 1️⃣ Find the student
//     const student = await Student.findByPk(studentId);
//     if (!student) return res.status(404).json({ error: 'Student not found' });

//     // 2️⃣ Try to find OR create the course
//     const [foundCourse, created] = await Course.findOrCreate({
//       where: {
//         title: course.title,
//         faculty: course.faculty,
//       },
//       defaults: {
//         unit: course.unit, // only used if new course is created
//       },
//     });

//     // 3️⃣ Enroll the student
//     await student.addCourse(foundCourse, {
//       through: {
//         enrolledDate,
//         grade,
//       },
//     });

//     res.status(200).json({
//       message: 'Student enrolled successfully',
//       course: {
//         id: foundCourse.id,
//         title: foundCourse.title,
//         faculty: foundCourse.faculty,
//         unit: foundCourse.unit,
//         newlyCreated: created,
//       },
//     });
//   } catch (error) {
//     console.error('Enrollment error:', error);
//     res.status(500).json({ error: 'Server error', details: error.message });
//   }
// };




// const getStudentWithCourses = async (req, res) => {
//   try {
//     const { studentId } = req.params;

//     const student = await Student.findByPk(studentId, {
//       include: {
//         model: Course,
//         as: 'courses', // 👈 use alias
//         attributes: ['title', 'faculty', 'unit'],
//         through: {
//           attributes: ['enrolledDate', 'grade'], // from Enrollment
//         },
//       },
//     });

//     if (!student) return res.status(404).json({ message: 'Student not found' });

//     res.status(200).json(student);
//   } catch (error) {
//     console.error('Get student error:', error);
//     res.status(500).json({ error: 'Server error', details: error.message });
//   }
// };







// const { Task, User } = db;

// // ✅ CREATE a new task
//  const createTask = async (req, res) => {
//   try {
//     const { title, creator_id, assignee_id } = req.body;

//     if (!title || !creator_id) {
//       return res.status(400).json({ message: 'Title and creator_id are required' });
//     }

//     const task = await Task.create({
//       title,
//       creator_id,
//       assignee_id: assignee_id || null,
//     });

//     res.status(201).json({
//       message: 'Task created successfully',
//       task,
//     });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };

// // ✅ GET task by ID (with creator and assignee info)
//  const getTaskById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const task = await Task.findByPk(id, {
//       include: [
//         {
//           model: User,
//           as: 'creator',
//           attributes: ['id', 'name', 'email'],
//         },
//         {
//           model: User,
//           as: 'assignee',
//           attributes: ['id', 'name', 'email'],
//         },
//       ],
//     });

//     if (!task) {
//       return res.status(404).json({ message: 'Task not found' });
//     }

//     res.json(task);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };






//   export {createUserWithProfile,createduserwithpost,getuserdetails,createStudent,enrollInCourse,getStudentWithCourses,createTask,getTaskById}