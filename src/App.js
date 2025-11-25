import { useState } from "react";

export default function BlogApp() {
  const [posts, setPosts] = useState([
    { id: 1, title: "Welcome to My Blog", content: "This is my first post!" },
  ]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  const addOrUpdatePost = () => {
    if (!title.trim() || !content.trim()) return;

    if (editingId) {
      setPosts((prev) =>
        prev.map((p) => (p.id === editingId ? { ...p, title, content } : p))
      );
      setEditingId(null);
    } else {
      const newPost = {
        id: posts.length + 1,
        title,
        content,
      };
      setPosts([newPost, ...posts]);
    }

    setTitle("");
    setContent("");
  };

  const startEdit = (post) => {
    setEditingId(post.id);
    setTitle(post.title);
    setContent(post.content);
  };

  const deletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Simple Blog App</h1>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "16px",
          borderRadius: "10px",
          marginBottom: "20px",
          background: "#fff",
        }}
      >
        <h2>{editingId ? "Edit Post" : "Create a Post"}</h2>
        <input
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          style={{
            width: "100%",
            padding: "10px",
            minHeight: "100px",
            marginBottom: "10px",
          }}
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          onClick={addOrUpdatePost}
          style={{ padding: "10px 20px", marginRight: "10px" }}
        >
          {editingId ? "Update" : "Publish"}
        </button>
        {editingId && (
          <button
            onClick={() => {
              setEditingId(null);
              setTitle("");
              setContent("");
            }}
            style={{ padding: "10px 20px", background: "#ddd" }}
          >
            Cancel
          </button>
        )}
      </div>

      <div>
        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              border: "1px solid #ccc",
              padding: "16px",
              borderRadius: "10px",
              marginBottom: "12px",
              background: "#fff",
            }}
          >
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <div style={{ marginTop: "10px" }}>
              <button
                onClick={() => startEdit(post)}
                style={{ padding: "6px 12px", marginRight: "8px" }}
              >
                Edit
              </button>
              <button
                onClick={() => deletePost(post.id)}
                style={{ padding: "6px 12px", background: "#e74c3c", color: "#fff" }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
