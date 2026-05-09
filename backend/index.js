require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");
const logger = require("./config/logger");
const path = require("path");
const fs = require("fs");
const mime = require("mime-types");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;

app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`, {
    ip: req.ip,
    userAgent: req.get("User-Agent"),
  });
  next();
});

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api", require("./routes/userRoutes"));
app.use("/api/videos", require("./routes/videoRoutes"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.get("/uploads/videos/:filename", (req, res) => {

  
  const filePath = path.join(
    __dirname,
    "uploads",
    "videos",
    req.params.filename
  );

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: "Видео не найдено" });
  }

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const range = req.headers.range;

  const contentType = mime.lookup(filePath) || "application/octet-stream";

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    const chunkSize = end - start + 1;
    const file = fs.createReadStream(filePath, { start, end });
    const head = {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunkSize,
      "Content-Type": contentType,
    };

    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      "Content-Length": fileSize,
      "Content-Type": contentType,
    };
    res.writeHead(200, head);
    fs.createReadStream(filePath).pipe(res);
  }
});

app.get("/", (req, res) => {
  logger.info("Запрос к корневому маршруту");
  res.json({ message: "Сервер работает!" });
});

app.use((err, req, res, next) => {
  logger.error("Ошибка сервера:", {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
  });
  res.status(500).json({
    message: "Внутренняя ошибка сервера",
    error:
      process.env.NODE_ENV === "development" ? err.message : "Ошибка сервера",
  });
});

app.use((req, res) => {
  logger.warn("Маршрут не найден", {
    url: req.originalUrl,
    method: req.method,
  });
  res.status(404).json({ message: "Маршрут не найден" });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`Сервер запущен на порту ${PORT}`);
      logger.info(`Режим: ${process.env.NODE_ENV || "development"}`);
    });
  })
  .catch((error) => {
    logger.error("Ошибка запуска сервера:", error);
    process.exit(1);
  });

process.on("SIGINT", async () => {
  logger.info("Завершение работы сервера...");
  process.exit(0);
});
