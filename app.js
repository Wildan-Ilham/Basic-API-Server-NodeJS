const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());

// Data tasks array
let tasks = [
  {
    id: 1,
    title: "Belajar Node js",
    description: "Mempelajari dasar-dasar Node.js dan Express",
    completed: false,
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    title: "Membuat REST API",
    description: "Membuat API sederhana dengan Express.js",
    completed: false,
    createdAt: "2024-01-15",
  },
  {
    id: 3,
    title: "Belajar Database",
    description: "Integrasi MySql dengan Node JS",
    completed: true,
    createdAt: "2024-01-14",
  },
];
// Endpoint - take all task
app.get("/api/task", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Data tasks berhasil diambil",
    data: tasks,
  });
});
// Endpoint - take one task
app.get("/api/tasks/:id", (req, res) => {
  // Mengambil id dari parameter URL
  const taskId = parseInt(req.params.id);
  // Mencari task berdasarkan id
  const task = tasks.find((t) => t.id === taskId);
  // Jika task ditemukan
  if (task) {
    res.status(200).json({
      success: true,
      message: `Data task dengan id ${taskId} berhasil diambil`,
      data: task,
    });
  } else {
    // Jika task tidak ditemukan
    res.status(404).json({
      success: false,
      message: `Task dengan id ${taskId} tidak ditemukan`,
    });
  }
});
// Route default untuk mengecek server
app.get('/', (req, res) => {
    res.json({
        message: 'Selamat datang di Tasks API',
        endpoints: {
            getAllTasks: 'GET /api/tasks',
            getTaskById: 'GET /api/tasks/:id'
        }
    });
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
