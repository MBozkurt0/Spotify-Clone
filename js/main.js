import { GetAPI } from "./api.js";
import { UI } from "./UI.js";

// const fetchApi = new GetAPI();

// await fetchApi.getData();

const fetchApi = new GetAPI();
const getUI = new UI();
document.addEventListener("DOMContentLoaded", async () => {
  getUI.renderLoader();
  const songs = await fetchApi.getData();
  getUI.renderCard(songs);
});

getUI.form.addEventListener("submit", async (e) => {
  // kendiğinden sayfayı yenielemesin diye
  e.preventDefault();
  const searchingValue = e.target[0].value.trim();
  console.log(searchingValue);
  if (!searchingValue) {
    alert("arama kısmı boş olamaz");
    return;
  } else {
    getUI.renderLoader();
    getUI.title.textContent = `${searchingValue} için arama sonuçları`;
    const songs = await fetchApi.searchingCardsAPI(searchingValue);
    getUI.renderCard(songs);
  }
});

getUI.menuList.addEventListener("click", (e) => {
  const element = e.target;
  if (element.classList.contains("play")) {
    const card = element.closest(".card");
    const cardAttr = card.dataset;
    getUI.renderPlayer(cardAttr);
  }
});
