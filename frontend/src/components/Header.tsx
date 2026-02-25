import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="flex items-center justify-between">
            <Link to="/" className="text-xl font-semibold">
                TechBlog
            </Link>
            <nav className="flex gap-4 text-sm text-slate-600">
                <Link to="/posts" className="hover:underline">
                    文章
                </Link>
                <Link to="/about" className="hover:underline">
                    关于
                </Link>
                <Link to="/admin" className="hover:underline">
                    后台
                </Link>
            </nav>
        </header>
    );
}
