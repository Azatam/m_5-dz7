import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [search, setSearch] = useState("");

  // GET POSTS
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await axios.get("https://dummyjson.com/posts");
        setPosts(res.data.posts);
      } catch (err) {
        console.log("Ошибка GET:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // ADD POST
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      console.log("Поля не должны быть пустыми");
      return;
    }

    setSending(true);

    try {
      const res = await axios.post("https://dummyjson.com/posts/add", {
        title,
        body,
        userId: 1,
      });

      console.log("Успешно добавлено:", res.data);

      setPosts([res.data, ...posts]); // локально добавляем
      setTitle("");
      setBody("");
      alert("Пост успешно создан!");
    } catch (err) {
      console.log("Ошибка POST:", err);
    } finally {
      setSending(false);
    }
  };

  // DELETE (локально)
  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  // FILTER
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Posts App</h1>

      {/* FORM */}
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Текст поста"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button disabled={sending}>
          {sending ? "Отправка..." : "Отправить"}
        </button>
      </form>

      {/* SEARCH */}
      <input
        className="search"
        placeholder="Поиск по заголовку..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* POSTS */}
      {loading ? (
        <p>Загрузка...</p>
      ) : (
        <div className="posts">
          {filteredPosts.map((post) => (
            <div key={post.id} className="post">
              <h3>{post.title}</h3>
              <p>{post.body}</p>

              <button onClick={() => deletePost(post.id)}>
                Удалить
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}