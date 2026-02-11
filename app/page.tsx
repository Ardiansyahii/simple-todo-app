"use client";

import { useState, useEffect } from "react";

type Todo = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
};

export default function Home() {
  // STATE UTAMA
  const [isDashboard, setIsDashboard] = useState(false);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  // FUNGSI UNTUK DASHBOARD
  const fetchTodos = async () => {
    try {
      const response = await fetch("/api/todos");
      const data = await response.json();
      if (data.success) setTodos(data.data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isDashboard) {
      fetchTodos();
    }
  }, [isDashboard]);

  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      const data = await response.json();
      if (data.success) {
        setTitle("");
        setDescription("");
        fetchTodos();
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const toggleTodo = async (id: number, completed: boolean) => {
    try {
      await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      fetchTodos();
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const deleteTodo = async (id: number) => {
    if (!confirm("Hapus?")) return;
    try {
      await fetch(`/api/todos/${id}`, { method: "DELETE" });
      fetchTodos();
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // ====================
  // TAMPILAN LANDING PAGE
  // ====================
  if (!isDashboard) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col justify-center items-center p-4">
        <div className="text-center max-w-2xl">
          {/* Logo */}
          <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-white text-3xl">✓</span>
          </div>

          {/* Judul */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple Todo App
          </h1>

          {/* Deskripsi */}
          <p className="text-lg text-gray-600 mb-8">
            Aplikasi todo list sederhana untuk mengatur tugas sehari-hari. Cukup
            klik tombol di bawah untuk mulai!
          </p>

          {/* Tombol Masuk */}
          <button
            onClick={() => setIsDashboard(true)}
            className="px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition shadow-lg"
          >
            🚀 Masuk ke Aplikasi
          </button>

          {/* Fitur-fitur */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl mb-2">➕</div>
              <h3 className="font-bold">Tambah</h3>
              <p className="text-sm text-gray-600">Tambah tugas baru</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl mb-2">✓</div>
              <h3 className="font-bold">Selesaikan</h3>
              <p className="text-sm text-gray-600">Centang jika selesai</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl mb-2">🗑️</div>
              <h3 className="font-bold">Hapus</h3>
              <p className="text-sm text-gray-600">Hapus tugas</p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-gray-500 text-sm">
            Dibuat dengan Next.js + MySQL • Simple untuk pemula
          </div>
        </div>
      </div>
    );
  }

  // ====================
  // TAMPILAN DASHBOARD
  // ====================
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Todo List Saya</h1>
            <p className="text-gray-600">Kelola tugas Anda di sini</p>
          </div>

          <button
            onClick={() => setIsDashboard(false)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
          >
            ← Kembali
          </button>
        </div>

        {/* Form Tambah Todo */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">Tambah Tugas Baru</h2>
          <form onSubmit={addTodo} className="space-y-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul tugas..."
              className="w-full p-3 border rounded-lg"
              required
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Deskripsi (opsional)..."
              className="w-full p-3 border rounded-lg"
              rows={2}
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Tambah Tugas
            </button>
          </form>
        </div>

        {/* Daftar Todos */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              Daftar Tugas ({todos.length})
            </h2>
            <div className="text-sm text-gray-500">
              Selesai: {todos.filter((t) => t.completed).length}
            </div>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-gray-600">Memuat...</p>
            </div>
          ) : todos.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              Belum ada tugas. Tambahkan tugas pertama Anda!
            </div>
          ) : (
            <div className="space-y-3">
              {todos.map((todo) => (
                <div
                  key={todo.id}
                  className={`p-4 border rounded-lg flex items-center justify-between ${
                    todo.completed ? "bg-green-50" : "bg-white"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => toggleTodo(todo.id, todo.completed)}
                      className={`w-6 h-6 rounded-full border-2 ${
                        todo.completed
                          ? "bg-green-500 border-green-500"
                          : "border-gray-400"
                      }`}
                    >
                      {todo.completed && "✓"}
                    </button>

                    <div>
                      <h3
                        className={`font-medium ${
                          todo.completed ? "line-through text-gray-500" : ""
                        }`}
                      >
                        {todo.title}
                      </h3>
                      {todo.description && (
                        <p className="text-sm text-gray-600">
                          {todo.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Simple Todo App</p>
        </div>
      </div>
    </div>
  );
}