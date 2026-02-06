// Controlla se siamo nella pagina /admin
if (window.location.pathname.includes("/admin")) {
  document.body.innerHTML = `
    <div id="admin-panel">
      <h1>🛠 Pannello Admin</h1>
      <p>Modifica i piatti e i prezzi qui sotto:</p>
      <div id="admin-menu"></div>
      <button id="save-menu">Salva Menu</button>
    </div>
  `;

  let menu = JSON.parse(localStorage.getItem("menu")) || [
    {nome:"Spaghetti alla Carbonara", ingredienti:"Pasta, uova, guanciale, pecorino", prezzo:"€12"},
    {nome:"Risotto ai Funghi", ingredienti:"Riso, funghi porcini, burro, parmigiano", prezzo:"€14"},
    {nome:"Tagliata di Manzo", ingredienti:"Manzo, rucola, parmigiano, olio extra vergine", prezzo:"€18"},
    {nome:"Tiramisù della Casa", ingredienti:"Mascarpone, caffè, savoiardi, cacao", prezzo:"€6"}
  ];

  const adminDiv = document.getElementById("admin-menu");

  function renderAdminMenu() {
    adminDiv.innerHTML = "";
    menu.forEach((piatto, index) => {
      adminDiv.innerHTML += `
        <div>
          <label>Nome:</label>
          <input type="text" value="${piatto.nome}" id="nome-${index}">
          <label>Ingredienti:</label>
          <input type="text" value="${piatto.ingredienti}" id="ing-${index}">
          <label>Prezzo:</label>
          <input type="text" value="${piatto.prezzo}" id="prezzo-${index}">
          <hr>
        </div>
      `;
    });
  }

  renderAdminMenu();

  document.getElementById("save-menu").addEventListener("click", () => {
    menu.forEach((piatto, index) => {
      piatto.nome = document.getElementById(`nome-${index}`).value;
      piatto.ingredienti = document.getElementById(`ing-${index}`).value;
      piatto.prezzo = document.getElementById(`prezzo-${index}`).value;
    });
    localStorage.setItem("menu", JSON.stringify(menu));
    alert("Menu salvato!");
  });

} else {
  // Pagina normale
  let menu = JSON.parse(localStorage.getItem("menu")) || [
    {nome:"Spaghetti alla Carbonara", ingredienti:"Pasta, uova, guanciale, pecorino", prezzo:"€12"},
    {nome:"Risotto ai Funghi", ingredienti:"Riso, funghi porcini, burro, parmigiano", prezzo:"€14"},
    {nome:"Tagliata di Manzo", ingredienti:"Manzo, rucola, parmigiano, olio extra vergine", prezzo:"€18"},
    {nome:"Tiramisù della Casa", ingredienti:"Mascarpone, caffè, savoiardi, cacao", prezzo:"€6"}
  ];

  const menuDiv = document.getElementById("menu");

  menu.forEach(piatto => {
    const div = document.createElement("div");
    div.className = "menu-item";
    div.innerHTML = `
      <h2>${piatto.nome}</h2>
      <p>${piatto.ingredienti}</p>
      <p class="price">${piatto.prezzo}</p>
    `;
    menuDiv.appendChild(div);
  });
}
