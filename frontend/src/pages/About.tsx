import React from "react";

export default function About() {
    return (
        <div className="card">
            <h2 className="text-2xl font-semibold">关于我</h2>
            <p className="mt-4 text-slate-500">
                我是一个热爱前端与架构的工程师，专注于构建现代、简约且高效的产品。
            </p>
            <div className="mt-4">
                <div className="text-sm">技术方向</div>
                <ul className="mt-2 text-slate-500 list-disc list-inside">
                    <li>React / Vite</li>
                    <li>设计与交互</li>
                    <li>性能与架构</li>
                </ul>
            </div>
            <div className="mt-4">
                <div className="text-sm">联系</div>
                <div className="mt-2 text-slate-500">
                    GitHub:{" "}
                    <a href="https://github.com/" className="text-blue-500">
                        github.com/your
                    </a>
                </div>
            </div>
        </div>
    );
}
