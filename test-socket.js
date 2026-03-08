const { io } = require("socket.io-client");

const socket = io("http://localhost:3000/geoprocessing");

socket.on("connect", () => {
  console.log("Connected:", socket.id);

  socket.emit("join:channel", { channelId: "595" });

  socket.emit("send:message", {
    channelId: "595",
    userId: "167",
    userName: "Gabriel",
    text: "teste socket"
  });
});

socket.on("message:sent", (data) => {
  console.log("Message received:", data);
});

socket.on("messages:received", (data) => {
  console.log("Messages:", data);
});