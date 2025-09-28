async function loadMessages() {
  const res = await fetch("/messages");
  const data = await res.json();

  const messagesDiv = document.getElementById("messages");
  messagesDiv.innerHTML = "";

  data.reverse().forEach(msg => {
    const div = document.createElement("div");
    div.className = "message";
    div.innerHTML = `<strong>${msg.is_anonymous ? "Anonymous" : msg.author}</strong>: ${msg.content}`;
    messagesDiv.appendChild(div);
  });
}

document.getElementById("chatForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const author = document.getElementById("author").value;
  const content = document.getElementById("content").value;
  const is_anonymous = document.getElementById("is_anonymous").checked;

  await fetch("/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ author, content, is_anonymous })
  });

  document.getElementById("content").value = "";
  loadMessages();
});

// Auto-refresh every 3 seconds
setInterval(loadMessages, 3000);
loadMessages();