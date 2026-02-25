import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

export default function PostDetail() {
    const { id } = useParams();
    const [post, setPost] = useState<any>(null);
    useEffect(() => {
        if (!id) return;
        api.get(`/posts/${id}`).then((r) => setPost(r.data.data));
    }, [id]);

    if (!post) return <div className="card">加载中...</div>;

    return (
        <article className="card">
            <h1 className="text-2xl font-semibold">{post.title}</h1>
            <div className="mt-4 prose max-w-none">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeSanitize]}
                >
                    {post.content}
                </ReactMarkdown>
            </div>
            <div className="mt-6 text-sm text-slate-500">
                阅读: {post.views || 0}
            </div>
        </article>
    );
}
