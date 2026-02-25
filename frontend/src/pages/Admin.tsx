import React, { useEffect, useState } from "react";
import api from "../api";
import Editor from "../components/Editor";

export default function Admin() {
    const [posts, setPosts] = useState<any[]>([]);
    const [editing, setEditing] = useState<any | null>(null);

    function load() {
        api.get("/posts").then((r) => setPosts(r.data.data || []));
    }

    useEffect(() => {
        load();
    }, []);

    async function handleDelete(id: string) {
        await api.delete(`/posts/${id}`);
        load();
    }

    return (
        <div>
            <h2 className="text-2xl font-semibold">后台管理</h2>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="card">
                    <h3 className="font-medium">新建 / 编辑文章</h3>
                    <Editor
                        onSaved={() => {
                            setEditing(null);
                            load();
                        }}
                        editing={editing}
                    />
                </div>
                <div className="card">
                    <h3 className="font-medium">文章列表</h3>
                    <ul className="mt-4 space-y-3">
                        {posts.map((p) => (
                            <li
                                key={p.id}
                                className="flex justify-between items-center"
                            >
                                <div>
                                    <div className="font-medium">{p.title}</div>
                                    <div className="text-sm text-slate-500">
                                        {new Date(
                                            p.publishedAt
                                        ).toLocaleString()}
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        className="px-3 py-1 rounded bg-slate-100 text-sm"
                                        onClick={() => setEditing(p)}
                                    >
                                        编辑
                                    </button>
                                    <button
                                        className="px-3 py-1 rounded bg-red-500 text-white text-sm"
                                        onClick={() => handleDelete(p.id)}
                                    >
                                        删除
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
