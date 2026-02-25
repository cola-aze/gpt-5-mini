import React from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post }: { post: any }) {
    return (
        <article className="card">
            <Link
                to={`/posts/${post.id}`}
                className="no-underline text-inherit"
            >
                <h3 className="text-lg font-medium">{post.title}</h3>
                <p className="mt-2 text-sm text-slate-500 line-clamp-3">
                    {post.content.slice(0, 200)}
                    {post.content.length > 200 ? "..." : ""}
                </p>
            </Link>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                <div>
                    {post.tags?.slice(0, 3).map((t: string) => (
                        <span key={t} className="mr-2">
                            #{t}
                        </span>
                    ))}
                </div>
                <div>{new Date(post.publishedAt).toLocaleDateString()}</div>
            </div>
        </article>
    );
}
