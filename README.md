# IT Department Library Management System
### Pravara Rural Engineering College, Loni
### Department of Information Technology

A premium library management system built for the IT Department Library at PREC, Loni — managed by **Ms. K. T. Bhandwalkar**, Departmental Library I/C.

---

## ✨ Features

- **Dashboard** — Live stats overview, active borrowings, category-wise availability breakdown
- **Books Inventory** — Complete list of 122 books with search, category filter, add/edit/delete
- **Issue Book** — Create borrowing entries with student name, class, date, month, day, book & quantity
- **Active Borrowings** — View all currently issued books with overdue highlighting, mark as returned
- **Return History** — Complete return records with Export to CSV

---

## 💻 Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🚀 Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
npm install
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard
1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import the repository
4. Framework: **Vite** (auto-detected)
5. Click **Deploy**

---

## 📦 Tech Stack

- **React 18** with hooks
- **Vite** build tool
- **lucide-react** icons
- **localStorage** for data persistence (no backend needed)
- **Google Fonts** — Playfair Display + DM Sans

---

## 📚 Library Info

- **Institution:** Pravara Rural Engineering College, Loni
- **Department:** Information Technology
- **Library I/C:** Ms. K. T. Bhandwalkar
- **HoD:** Dr. S. K. Korde
- **Total Books:** 122 titles

---

*Data is stored in the browser's localStorage. For a shared multi-device setup, contact your IT team to integrate a backend.*
