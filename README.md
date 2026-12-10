# Face Recognition-Based Attendance Management System

A web-based attendance portal and dashboard designed to receive, store, and manage automated student attendance records using **React.js**, **Node.js**, **Express.js**, and **MySQL**.

> **Academic Context:** Developed as an MCA Major Project at Galgotias University (`'O'` Outstanding Grade) and documented in a research paper presented at **ICEAT 2025**.

---

## 🏗️ System Architecture

```text
[Face Recognition Module]
          │
          ▼  HTTP POST (/api/attendance)
[Node.js & Express.js REST API]
          │
          ▼  SQL Queries (mysql2)
   [MySQL Database]
          │
          ▼  HTTP GET (/api/attendance)
[React.js Web Dashboard]  ──► Search, Filter & View Logs
