const http = require("http");
const cors = require("cors");
const express = require("express");
const { Server } = require("socket.io");
const registerPollSocket = require("./pollSocket");

const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

app.use(express.json());

// Backend health check
app.get("/", (req, res) => {
  res.status(200).json({
    message: "LivePoll Backend is running successfully!",
    status: "OK",
  });
});

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

registerPollSocket(io);

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`LivePoll server running on port ${PORT}`);
});
