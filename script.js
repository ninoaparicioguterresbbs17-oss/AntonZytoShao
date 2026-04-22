const data = [
  {
    title: "Voltagen (Volt)",
    desc: "Voltagen mak diferensia potencial eletriku entre pontu rua iha cirkuito, ne'ebe halo corrente eletriku sai no tama",
    symbol: "V"
  },
  {
    title: "Corrente (Ampere)",
    desc: "Corrente eletrika mak fluxu hosi elektrons livres ne'ebe halo movimentasaun atraves iha condutor ida nia laran.",
    symbol: "I"
  },
  {
    title: "Resistor (ohm)",
    desc: "Resistor mak componente eletroniku ne'ebe utiliza atu halo limitasaun ou kontrola ba passagen corrente eletrika nian iha citkuito laran.",
    symbol: "R"

  },
  {
    title: "Potensia(watt)",
    desc: "Potensia eletrika mak kuantidade hosi energia eletrika ne'ebe konsumida ka produzida hosi dispositivo ida, iha tempu ne'ebe determinado.",
    symbol: "P"
  },
  {
    title: "Capasitor",
    desc: "Capasitor mak componente eletroniku ne'ebe armajena energia eletrika temporariamente iha forma campo eletriku.",
    symbol: "C"
  }
  
];

const listDiv = document.getElementById("list");
const detailDiv = document.getElementById("detail");
const search = document.getElementById("search");

// tampilkan list
function renderList(items) {
  listDiv.innerHTML = "";

  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = item.title;

    div.onclick = () => {
      detailDiv.innerHTML = `
        <h2>${item.title}</h2>
        <p><b>Simbol:</b> ${item.symbol}</p>
        <p>${item.desc}</p>
      `;
    };

    listDiv.appendChild(div);
  });
}

// search fitur
search.addEventListener("input", () => {
  const keyword = search.value.toLowerCase();

  const filtered = data.filter(item =>
    item.title.toLowerCase().includes(keyword)
  );

  renderList(filtered);
});

// tampil awal
renderList(data);