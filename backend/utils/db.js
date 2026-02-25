const fs = require("fs").promises;
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "data", "posts.json");

async function ensure() {
    try {
        await fs.access(DB_PATH);
    } catch (e) {
        await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
        await fs.writeFile(DB_PATH, "[]", "utf8");
    }
}

async function read() {
    await ensure();
    const raw = await fs.readFile(DB_PATH, "utf8");
    try {
        return JSON.parse(raw || "[]");
    } catch (e) {
        return [];
    }
}

async function write(data) {
    await ensure();
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

module.exports = { read, write };
