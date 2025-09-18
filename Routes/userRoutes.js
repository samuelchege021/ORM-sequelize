import {  createCourse, createEnrollment, createPost, createStudent, createUserWithProfile, getAllPosts, getEnrollments, getPostById, getPostsByUser, getUserWithProfile} from '../controllers/usercontrollers.js';
import express from 'express';

const router = express.Router();




// POST /users
router.post('/users', createUserWithProfile);
router.get('/users/:id', getUserWithProfile);
router.post('/posts', createPost)
router.get('/posts', getAllPosts)
router.get('/posts/:id', getPostById)
router.get('/users/:userId/posts', getPostsByUser); // posts by 

router.post('/students', createStudent)
router.post('/course', createCourse)
router.post('/enroll', createEnrollment);

router.get('/enroll', getEnrollments);


// router.post('/usersp',createduserwithpost);
// router.get('/users',getuserdetails)

// router.post('/students', createStudent);
// router.post('/students/enroll', enrollInCourse);
// router.get('/students/:studentId/courses', getStudentWithCourses);
// router.post('/tasks', createTask);
// router.get('/tasks/:id', getTaskById);




export default router
