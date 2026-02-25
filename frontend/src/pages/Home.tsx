import React, { useEffect, useState } from "react";
import api from "../api";
import PostCard from "../components/PostCard";
import { Link } from "react-router-dom";

export default function Home() {
    const [posts, setPosts] = useState<any[]>([]);
    useEffect(() => {
        api.get("/posts").then((r) => setPosts(r.data.data || []));
    }, []);

    return (
        <div>
            <section className="card">
                <h1 className="text-3xl font-semibold">我的技术分享</h1>
                <p className="mt-3 text-slate-500">现代 · 极简 · 开发者视角</p>
                <div className="mt-4 flex gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-sm">
                        React
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-sm">
                        Vite
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-sm">
                        Tailwind
                    </span>
                </div>
            </section>

            <section className="mt-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-medium">最新文章</h2>
                    <Link to="/posts" className="text-sm text-slate-500">
                        查看全部
                    </Link>
                </div>
                <div className="mt-4 grid gap-4">
                    {posts.slice(0, 5).map((p) => (
                        <PostCard key={p.id} post={p} />
                    ))}
                </div>
            </section>
        </div>
    );
}
