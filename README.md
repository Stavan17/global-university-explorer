# 🌍 Global University Explorer  

**Placement Task – 2026**

A full-stack MERN application that allows users to search universities by **country**, filter by **state/province**, and **download university cards as JPEG images**.

This project was built as part of a technical placement assignment.

---

## 🚀 Features

- ✅ Search universities by **Country**
- ✅ Filter universities by **State / Province**
- ✅ View university details:
  - Name  
  - Country  
  - State / Province  
  - Alpha-2 Code  
  - Website  
  - Domains  
- ✅ Download each university card as a **JPEG image**
- ✅ Fully responsive and modern UI
- ✅ MongoDB database with ingested data

---

## 🧠 Tech Stack

### Frontend:

- React.js (Vite)
- Axios
- HTML5, CSS3
- html2canvas (for JPEG download)

### Backend:

- Node.js
- Express.js
- MongoDB
- Mongoose
- Dotenv
- CORS

---

## 📁 Project Structure

placement-task/
├── backend/
│ ├── models/
│ │ └── University.js
│ ├── scripts/
│ │ └── ingestUniversities.js
│ ├── data/
│ │ └── universities.json
│ ├── server.js
│ └── .env
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ └── UniversityCard.jsx
│ │ ├── App.jsx
│ │ ├── App.css
│ │ └── main.jsx
│ └── index.html
│
└── README.md

---
