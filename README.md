# DevBlog — React Blog Application

A modern, full-featured blog application built with **React**, **Vite**, **Tailwind CSS**, and **Jotai** for state management.

---

## ✨ Features

- **Dynamic Blog Feed:** Fetches initial articles from the DummyJSON API and displays them in a clean, responsive card grid.
- **Tag Filtering:** Click any tag pill on a card or use the Home page filter bar to instantly filter articles by topic.
- **Bookmark System:** Save articles for later using the ribbon icon. Bookmarks are managed via Jotai and persisted in `localStorage`.
- **Remove Bookmarks:** Effortlessly manage saved posts with a dedicated **Remove Bookmark** button on the Bookmarks page.
- **Create Post Functionality:** Publish new articles dynamically into your feed with instant state updates.
- **Live Metrics:** Displays real-time likes and comment counts on every blog card and detail view.

---

## 🚀 Tech Stack

- **Frontend Framework:** React 18 (Vite)
- **Styling:** Tailwind CSS
- **State Management:** Jotai
- **Icons:** React Icons (`react-icons/bs`)
- **Routing:** React Router DOM

---

## 📂 Project Structure

```

src/
├── atoms/
│   └── bookmarkAtoms.jsx       # Jotai state & localStorage persistence
├── components/
│   ├── BlogCard.jsx            # Article card with bookmark toggle & metrics
│   ├── BlogForm.jsx            # Reusable form for post creation
│   └── Navbar.jsx              # Sticky navigation bar with bookmark badge
├── pages/
│   ├── BlogDetails.jsx         # Full article view with comments
│   ├── Bookmarks.jsx           # Saved articles page with remove button
│   ├── CreatePost.jsx          # New post creation page
│   ├── Home.jsx                # Main feed with interactive tag filtering
│   └── NotFound.jsx            # 404 error fallback view
├── services/
│   └── blogService.js          # API fetch logic for DummyJSON
├── App.jsx                     # Application routing & initialization
├── index.css                   # Tailwind CSS imports
└── main.jsx                    # Application entry point
```

## 📦 Installation

Clone the repository

```bash
git clone https://github.com/HayatAbdulfetah/blog-app-react
```

Navigate to the project folder

```bash
cd blog-app-react
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

## 🌐 Live Demo

```
https://blog-app-react-iota.vercel.app/
```

## 👩‍💻 Author

**Hayat Abdulfetah**

Software Engineering Student
