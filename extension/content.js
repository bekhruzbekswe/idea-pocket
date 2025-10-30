const API_BASE = "https://your-site.netlify.app/.netlify/functions";
let userId = localStorage.getItem("ideapocket_user");

if (!userId) {
  userId = crypto.randomUUID();
  localStorage.setItem("ideapocket_user", userId);
}

document.addEventListener("mouseup", async (e) => {
  const selection = window.getSelection().toString().trim();
  if (!selection) return;

  // Remove existing tooltip if any
  document.querySelectorAll(".ideapocket-tooltip").forEach(t => t.remove());

  const tooltip = document.createElement("div");
  tooltip.className = "ideapocket-tooltip";
  tooltip.innerHTML = "Loading categories...";
  document.body.appendChild(tooltip);

  const { x, y } = e;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;

  const res = await fetch(`${API_BASE}/getCategories?userId=${userId}`);
  const cats = await res.json();

  tooltip.innerHTML = cats.map(c => `<button>${c.name}</button>`).join(" ") +
    `<button class="new-cat">+</button>`;

  tooltip.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", async () => {
      const category = btn.innerText === "+" 
        ? prompt("New category name:") 
        : btn.innerText;

      if (!category) return;

      await fetch(`${API_BASE}/saveIdea`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          text: selection,
          category,
          url: location.href
        })
      });

      tooltip.remove();
    });
  });
});
