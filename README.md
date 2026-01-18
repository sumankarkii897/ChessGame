# ♟️ React Chess Game with AI (Minimax)

A simple chess game built using **React** where a **human player (White)** plays against an **AI opponent (Black)** powered by the **Minimax algorithm**.  
This project demonstrates core concepts of **React state management**, **game logic**, and **basic AI decision-making**.

---

## 🚀 Live Demo

👉 Deployed on Vercel:  
**https://chess-game-hnkw5lpts-sumankarkii897s-projects.vercel.app/**

---

## 🧠 Features

- ✅ Interactive chessboard UI
- ✅ Human vs AI gameplay
- ✅ AI powered by Minimax algorithm
- ✅ Turn-based system (White → Black)
- ✅ Basic check & checkmate detection
- ✅ Clean component-based architecture
- ✅ Deployed on Vercel

---

## 🛠️ Tech Stack

- **React (JSX)**
- **JavaScript (ES6+)**
- **Tailwind CSS**
- **Vite**
- **Vercel (Deployment)**

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── Board.jsx        # Chessboard layout
│   └── Square.jsx       # Individual square
│
├── logic/
│   ├── chessLogic.js    # Piece movement rules
│   ├── minimax.js       # AI logic (Minimax)
│   ├── evaluate.js      # Board evaluation
│   └── check.js         # Check & checkmate detection
│
├── App.jsx              # Main application logic
├── main.jsx             # React entry point
└── index.css            # Tailwind styles
