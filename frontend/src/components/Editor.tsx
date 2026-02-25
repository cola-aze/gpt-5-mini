import React, { useState, useEffect } from "react";
import api from "../api";

export default function Editor({ editing, onSaved }: any) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [tags, setTags] = useState("");

    useEffect(() => {
        if (editing) {
            setTitle(editing.title || "");
            setContent(editing.content || "");
            setTags((editing.tags || []).join(","));
        }
    }, [editing]);

    async function submit() {
        const payload = {
            title,
            content,
            tags: tags
                .split(",")
                .map((s: string) => s.trim())
                .filter(Boolean),
        };
        if (editing && editing.id) {
            await api.put(`/posts/${editing.id}`, payload);
        } else {
            await api.post("/posts", payload);
        }
        setTitle("");
        setContent("");
        setTags("");
        onSaved && onSaved();
    }

    return (
        <div className="mt-4">
            <input
                className="w-full p-2 border rounded mb-2"
                placeholder="标题"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <input
                className="w-full p-2 border rounded mb-2"
                placeholder="标签，逗号分隔"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
            />
            <textarea
                className="w-full p-3 border rounded h-40"
                placeholder="Markdown 内容"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <div className="mt-2 flex gap-2">
                <button
                    className="px-4 py-2 rounded bg-slate-800 text-white"
                    onClick={submit}
                >
                    保存
                </button>
                <button
                    className="px-4 py-2 rounded bg-slate-100"
                    onClick={() => {
                        setTitle("");
                        setContent("");
                        setTags("");
                    }}
                >
                    重置
                </button>
            </div>
        </div>
    );
}
