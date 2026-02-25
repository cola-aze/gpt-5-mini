const db = require("../utils/db");
const { v4: uuidv4 } = require("uuid");

async function list(req, res) {
    const posts = await db.read();
    res.json({
        success: true,
        data: posts.sort((a, b) => b.publishedAt - a.publishedAt),
    });
}

async function get(req, res) {
    const posts = await db.read();
    const post = posts.find((p) => p.id === req.params.id);
    if (!post)
        return res.status(404).json({ success: false, data: "Not found" });
    // increase view count
    post.views = (post.views || 0) + 1;
    await db.write(posts);
    res.json({ success: true, data: post });
}

async function create(req, res) {
    const { title, content, tags = [], category = "" } = req.body;
    if (!title || !content)
        return res
            .status(400)
            .json({ success: false, data: "title & content required" });
    const posts = await db.read();
    const newPost = {
        id: uuidv4(),
        title,
        content,
        tags,
        category,
        views: 0,
        publishedAt: Date.now(),
    };
    posts.push(newPost);
    await db.write(posts);
    res.json({ success: true, data: newPost });
}

async function update(req, res) {
    const posts = await db.read();
    const idx = posts.findIndex((p) => p.id === req.params.id);
    if (idx === -1)
        return res.status(404).json({ success: false, data: "Not found" });
    const updated = Object.assign(posts[idx], req.body, {
        updatedAt: Date.now(),
    });
    posts[idx] = updated;
    await db.write(posts);
    res.json({ success: true, data: updated });
}

async function remove(req, res) {
    const posts = await db.read();
    const idx = posts.findIndex((p) => p.id === req.params.id);
    if (idx === -1)
        return res.status(404).json({ success: false, data: "Not found" });
    const removed = posts.splice(idx, 1)[0];
    await db.write(posts);
    res.json({ success: true, data: removed });
}

module.exports = { list, get, create, update, remove };
