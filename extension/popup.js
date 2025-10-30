const API_BASE = "https://your-site.netlify.app/.netlify/functions";
const userId = localStorage.getItem("ideapocket_user");

async function loadIdeas() {
  const res = await fetch(`${API_BASE}/getIdeas?userId=${userId}`);
  const data = await res.json();

  const grouped = data.reduce((acc, idea) => {
    acc[idea.category] = acc[idea.category] || [];
    acc[idea.category].push(idea);
    return acc;
  }, {});

  const container = document.getElementById("ideas");
  container.innerHTML = Object.entries(grouped)
    .map(([cat, ideas]) => `
      <div class="cat">
        <h4>${cat}</h4>
        <ul>${ideas.map(i => `<li>${i.text} <a href="${i.url}" target="_blank">🔗</a></li>`).join("")}</ul>
      </div>
    `)
    .join("");
}

loadIdeas();
