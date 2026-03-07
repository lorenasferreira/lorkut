// tiny store (fallback: array default)
const KEY = "orkut:tm";
const pageSize = 5;

// seed (só pra começar bonito)
const seed = [
  { id: crypto.randomUUID(), author: "Karine", message: "Lore é luz! 💖", likes: 2, date: Date.now()-86400000 },
  { id: crypto.randomUUID(), author: "Patrick", message: "Orgulho de você!", likes: 4, date: Date.now()-7200000 },
];
const $count = document.getElementById("tm-count");
const $form  = document.getElementById("tm-form");
const $author= document.getElementById("tm-author");
const $msg   = document.getElementById("tm-message");
const $left  = document.getElementById("tm-remaining");
const $more  = document.getElementById("tm-more");

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : seed;
  } catch { return seed; }
}
function save(list){ localStorage.setItem(KEY, JSON.stringify(list)); }

let data = load().sort((a,b)=>b.date-a.date);
let cursor = pageSize;

function render(initial=false){
  const slice = data.slice(0, cursor);
  $list.innerHTML = slice.map(item => `
    <li class="tm-item" data-id="${item.id}">
      <div class="tm-head">
        <strong class="tm-author">${escapeHtml(item.author)}</strong>
        <time class="tm-date">${new Date(item.date).toLocaleDateString()}</time>
      </div>
      <p class="tm-text">${linkify(escapeHtml(item.message))}</p>
      <button class="tm-like" aria-label="Like testimonial">👍 <span>${item.likes||0}</span></button>
    </li>
  `).join("");
  $count.textContent = data.length;
  $more.hidden = cursor >= data.length;
  if(initial && slice.length===0){
    $list.innerHTML = `<li class="muted">No testimonials yet.</li>`;
  }
}

function escapeHtml(s){ return s.replace(/[&<>"']/g, m=>({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[m])); }
function linkify(s){ return s.replace(/\bhttps?:\/\/\S+/g, m=>`<a href="${m}" target="_blank" rel="noopener">${m}</a>`); }

// like (event delegation)
$list.addEventListener("click", (e)=>{
  const btn = e.target.closest(".tm-like");
  if(!btn) return;
  const li = btn.closest(".tm-item");
  const id = li.dataset.id;
  const item = data.find(x=>x.id===id);
  item.likes = (item.likes||0)+1;
  save(data);
  btn.querySelector("span").textContent = item.likes;
});

// form submit
$form.addEventListener("submit",(e)=>{
  e.preventDefault();
  const author = $author.value.trim() || "Anonymous";
  const message = $msg.value.trim();
  if(!message) return;
  const item = { id: crypto.randomUUID(), author, message, likes: 0, date: Date.now() };
  data.unshift(item);
  save(data);
  $author.value = "";
  $msg.value = "";
  $left.textContent = $msg.maxLength;
  cursor = Math.max(pageSize, cursor); // mantém paginação
  render();
  $msg.focus();
});

// contador de caracteres
$msg.addEventListener("input", ()=>{
  const remain = $msg.maxLength - $msg.value.length;
  $left.textContent = remain;
});

// load more
$more.addEventListener("click", ()=>{
  cursor += pageSize;
  render();
});

// init
render(true);
