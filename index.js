const STORAGE_KEY = "colorsList";
const API_URL = "https://reqres.in/api/unknown";
const API_KEY = "reqres-free-v1"; 

// ===== Referencias de UI =====
const itemsContainer = document.querySelector("#list-items");
const btnLoad = document.querySelector("#btnLoad"); 
const btnClear = document.querySelector("#btnClear"); 

// ===== Utilidades de render =====
function clearList() {
  if (itemsContainer) itemsContainer.innerHTML = "";
}

function addItem(item) {
  const colourCard = document.createElement("section");
  colourCard.className = "card w-75 mb-3";
  itemsContainer.append(colourCard);

  const colourCardBody = document.createElement("article");
  colourCardBody.className = "card-body";
  colourCard.append(colourCardBody);

  const colourCardTitle = document.createElement("h5");
  colourCardTitle.className = "card-title";
  colourCardTitle.innerText = item.name;
  colourCardBody.append(colourCardTitle);

  const colourCardText = document.createElement("p");
  colourCardText.className = "card-text";
  colourCardText.innerText = item.pantone_value || item.pantone || "";
  colourCardBody.append(colourCardText);

  const colourCardColour = document.createElement("figure");
  colourCardColour.style = "background-color: " + item.color + ";";
  colourCardColour.innerText = item.color;
  colourCardBody.append(colourCardColour);
}

function renderList(arr) {
  clearList();
  if (!arr || arr.length === 0) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "Aun no hay nada xd";
    itemsContainer.append(p);
    return;
  }
  arr.forEach(addItem);
}

async function fetchColorsList() {
  try {
    const headers = {};
    if (API_KEY) headers["x-api-key"] = API_KEY;

    const res = await fetch(API_URL, { headers });

    const json = await res.json();
    const colors = json.data;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(colors)); // Tarea 3
    renderList(colors);                                        // Tarea 2
  } catch (err) {
    console.error("Error al cargar colores:", err);
    renderList([]);
  }
}

// ===== Tarea 4: cargar desde localStorage =====
function loadColorsFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    renderList([]);
    return;
  }
  try {
    const data = JSON.parse(raw);
    renderList(data);
  } catch {
    renderList([]);
  }
}

// ===== Tarea 5: borrar todo =====
function clearAll() {
  localStorage.removeItem(STORAGE_KEY);
  renderList([]);
}

if (btnLoad) btnLoad.addEventListener("click", fetchColorsList);
if (btnClear) btnClear.addEventListener("click", clearAll);

loadColorsFromStorage();
