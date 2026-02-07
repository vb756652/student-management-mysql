Student Management System (Node.js + Express + MySQL)

Steps:
1. Create database:
   CREATE DATABASE studentdb;
   USE studentdb;
   CREATE TABLE students (
     id INT AUTO_INCREMENT PRIMARY KEY,
     name VARCHAR(100),
     age INT,
     course VARCHAR(100)
   );

2. npm install
3. npm start
4. Open http://localhost:3000/dashboard