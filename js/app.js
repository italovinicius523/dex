const pokedex = document.getElementById("pokedex");
const search = document.getElementById("search");
const buttons = document.querySelectorAll(".generations button");

const cache = {};

const generations = {
  1:[1,151],2:[152,251],3:[252,386],4:[387,493],
  5:[494,649],6:[650,721],7:[722,809],8:[810,898],9:[899,1025]
};

async function getPokemon(id){
  if(cache[id]) return cache[id];
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await res.json();
  cache[id]=data;
  return data;
}

function createCard(pokemon,gen){
  const card=document.createElement("div");
  card.className="card";
  card.dataset.name=pokemon.name;

  card.innerHTML=`
    <small>Gen ${gen}</small>
    <img src="${pokemon.sprites.other["official-artwork"].front_default}">
    <h3>${pokemon.name}</h3>
  `;

  pokedex.appendChild(card);
}

async function loadGeneration(gen){
  pokedex.innerHTML="";
  buttons.forEach(b=>b.classList.remove("active"));
  document.querySelector(`[data-gen="${gen}"]`).classList.add("active");

  const [start,end]=generations[gen];
  for(let i=start;i<=end;i++){
    const p=await getPokemon(i);
    createCard(p,gen);
  }
}

document.getElementById("theme").onclick =
  () => document.body.classList.toggle("light");

search.oninput = e => {
  const v = e.target.value.toLowerCase();
  document.querySelectorAll(".card").forEach(c => {
    c.style.display = c.dataset.name.includes(v) ? "block" : "none";
  });
};

buttons.forEach(b => b.onclick = () => loadGeneration(b.dataset.gen));
loadGeneration(1);
