CREATE DATABASE IF NOT EXISTS attendance_db;
USE attendance_db;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_no VARCHAR(30) NOT NULL UNIQUE,
  full_name VARCHAR(100) NOT NULL,
  department VARCHAR(100) DEFAULT 'MCA',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS attendance_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  attendance_date DATE NOT NULL,
  marked_time TIME NOT NULL,
  status ENUM('Present', 'Absent', 'Late') NOT NULL DEFAULT 'Present',
  source VARCHAR(50) DEFAULT 'Face Recognition',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_student_attendance
    FOREIGN KEY (student_id) REFERENCES students(id)
    ON DELETE CASCADE
);

INSERT IGNORE INTO students (roll_no, full_name, department) VALUES
  ('MCA01', 'Aarav Sharma', 'MCA'),
  ('MCA02', 'Priya Verma', 'MCA'),
  ('MCA03', 'Rohan Gupta', 'MCA');

INSERT INTO attendance_logs (student_id, attendance_date, marked_time, status, source) VALUES
  (1, CURDATE(), '09:15:00', 'Present', 'Face Recognition'),
  (2, CURDATE(), '09:18:00', 'Present', 'Face Recognition'),
  (3, CURDATE(), '09:42:00', 'Late', 'Face Recognition');
