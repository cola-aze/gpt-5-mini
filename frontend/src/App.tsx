import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import Admin from "./pages/Admin";
import About from "./pages/About";
import Header from "./components/Header";

export default function App() {
    return (
        <div className="min-h-screen px-4 py-6 max-w-4xl mx-auto">
            <Header />
            <main className="mt-8">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/posts" element={<PostList />} />
                    <Route path="/posts/:id" element={<PostDetail />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </main>
            <footer className="mt-12 mb-6 text-center text-sm text-slate-500">
                © {new Date().getFullYear()} 技术分享博客
            </footer>
        </div>
    );
}
