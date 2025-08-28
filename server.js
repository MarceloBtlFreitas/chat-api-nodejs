const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

function gerarNomeAleatorio() {
  const nomes = ["Marcelo", "Maria", "Raul", "André", "Murilo", "Eric",];
  return nomes[Math.floor(Math.random() * nomes.length)];
}

io.on("connection", (socket) => {
  socket.username = gerarNomeAleatorio();
  socket.emit("username", socket.username);

  socket.on("chat message", (msg) => {
    io.emit("chat message", { user: socket.username, text: msg });
  });
});

server.listen(3000, () => {
  console.log("http://localhost:3000");
});
