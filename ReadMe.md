# Full-Stack Task Manager

## Overview
This is a full-stack web application for managing tasks. Users can register, login, and perform CRUD operations on tasks. The frontend communicates with the backend via APIs, and the backend interacts with a MySQL database.

## Features
- User Registration and Login
- Add, Update, Delete Tasks
- View Tasks for Logged-in Users
- API-backed Backend
- Dynamic Frontend Dashboard
- Logout functionality

## Frontend
- HTML, CSS, JavaScript
- Responsive Dashboard for task management
- Dynamic interaction with backend APIs
- http://127.0.0.1:5500/frontend/index.html (login page url)

## Backend
- Node.js + Express.js
- MySQL Database
- RESTful APIs for Users and Tasks

## API Endpoints

### Auth

POST-  http://localhost:5000/api/auth/register- Register user 
POST-  http://localhost:5000/api/auth/login- Login user 
GET-   http://localhost:5000/api/auth/users- Get all users 
GET-   http://localhost:5000/api/auth/user/:userId- Get single user 
DELETE- http://localhost:5000/api/auth/delete/:userId- Delete user & tasks 

### Tasks

POST- http://localhost:5000/api/tasks/create | Add new task |
GET- http://localhost:5000/api/tasks/user/:userId | Get tasks by user |
GET- http://localhost:5000/api/tasks | Get all tasks |
GET- http://localhost:5000/api/tasks/titles | Get task ID & title only |
GET- http://localhost:5000/api/tasks/:taskId | Get single task |
PUT- http://localhost:5000/api/tasks/update/:taskId | Update task |
DELETE- http://localhost:5000/api/tasks/delete/:taskId | Delete task |

## Database Schema

### Users Table

Users table contains user_id, Email and password
where user_id is primary key, email is unique key...


### Tasks Table

Task table consists of 3 rows called id, title, and user_id
where id is primary key and user_id is from users table which is a foreign key...



Finally, This is a Full-Stack Task Manager web application where users can register, login, and manage their tasks efficiently.

User Login: Existing users can log in and view their tasks in the dashboard.

User Registration: New users can register first. If the email already exists, it displays "Email already exists"; otherwise, it shows "Registered successfully".

Task Management: Users can add, update, and delete tasks. All changes are reflected automatically in the MySQL database.

Database Integration: All user and task data are stored in a MySQL database. Any CRUD operation on tasks updates the database in real-time.

API Testing: All backend APIs have been tested using Postman to ensure proper functionality.

This project demonstrates end-to-end full-stack integration, with a frontend dashboard interacting with a backend API, which in turn communicates with the database.




