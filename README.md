# 🎬 Audiovisual

Audiovisual is a Netflix-style movie browsing web application built with **React + Vite** using real movie data from the **TMDB API**.

It allows users to explore trending movies, view detailed information, and save their favorite movies with persistent state.

---

## 🔗 Live Demo

👉 https://audiovisual-git-main-abhishekanil551-gmailcoms-projects.vercel.app/

---

## ✨ Features

- Browse trending, top-rated, and action movies
- Movie details page with backdrop, overview, rating, genres, and runtime
- Add / remove movies from Favorites
- Favorites persist using localStorage
- Global state management using Context API
- Responsive, modern UI with hover interactions
- Clean routing using React Router

---

## 🛠 Tech Stack

- **Frontend:** React, Vite
- **Routing:** React Router
- **State Management:** Context API
- **API:** The Movie Database (TMDB)
- **Styling:** CSS
- **Deployment:** Vercel
- **Version Control:** Git & GitHub

---

## 📁 Project Structure

```text
src/
 ├── components/      # Reusable UI components
 ├── pages/           # Route-based pages
 ├── context/         # Global state (Favorites)
 ├── services/        # API logic (TMDB)
 ├── App.jsx
 └── main.jsx
