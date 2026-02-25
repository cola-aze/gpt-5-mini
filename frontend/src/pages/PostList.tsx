import React, { useEffect, useState } from "react";
import api from "../api";
import PostCard from "../components/PostCard";

export default function PostList() {
    const [posts, setPosts] = useState<any[]>([]);
    useEffect(() => {
        api.get("/posts").then((r) => setPosts(r.data.data || []));
    }, []);

    return (
        <div>
            <h2 className="text-2xl font-semibold">文章列表</h2>
            <div className="mt-4 grid gap-4">
                {posts.map((p) => (
                    <PostCard key={p.id} post={p} />
                ))}
            </div>
        </div>
    );
}
