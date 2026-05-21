"use strict";

const API_URL = "https://jsonplaceholder.typicode.com";

const btn = document.querySelector("#fetch_btn");
const container = document.querySelector("#users_container");
const loadingText = document.querySelector("#laoding_state");
const searchInput = document.querySelector(".search__input");
const selectInput = document.querySelector(".city-select");

let users = null;
let sortedUsers = null;
let searchText = "";
let selectedCity = selectInput.value;

const filterUsersBySearch = () => {
  return users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText) ||
      user.address.city.toLowerCase().includes(searchText) ||
      user.username.toLowerCase().includes(searchText) ||
      user.company.name.toLowerCase().includes(searchText),
  );
};

const fiterUsersByCity = () => {
  return 
}

const applyAllFilters = () => {
  return filterUsersBySearch();
};

const renderUsers = (data) => {
  container.innerHTML = "";
  const fragment = document.createDocumentFragment();
  data.forEach((user) => {
    const card = document.createElement("div");
    card.innerHTML = `
        <div class="user-card">
          <div class="user-card__header">
            <h2 class="user-card__name">${user.name}</h2>
            <span class="user-card__username">@${user.username}</span>
          </div>

          <div class="user-card__body">
            <p class="user-card__info">
              <span>Email:</span> ${user.email}
            </p>

            <p class="user-card__info">
              <span>Телефон:</span> ${user.phone}
            </p>

            <p class="user-card__info">
              <span>Місто:</span> ${user.address.city}
            </p>

            <p class="user-card__info">
              <span>Компанія:</span> ${user.company.name}
            </p>

            <p class="user-card__info">
              <span>Website:</span>
              <a 
                href="https://${user.website}" 
                target="_blank"
                class="user-card__link"
              >
                ${user.website}
              </a>
            </p>
          </div>

          <button class="user-card__favorite-btn">
            Додати в обране
          </button>
        </div>
      `;
    fragment.append(card);
  });

  container.append(fragment);
};

const fetchGetUsers = async (search = "") => {
  container.innerHTML = "";
  loadingText.style.display = "block";

  try {
    const response = await fetch(`${API_URL}/users`);
    users = await response.json();
    sortedUsers = users;
    renderUsers(users);
  } catch (err) {
    console.error(err);
    container.append("something went wrong");
  } finally {
    loadingText.style.display = "none";
  }
};

btn.addEventListener("click", () => {
  fetchGetUsers();
});

searchInput.addEventListener("input", (e) => {
  if (!users) return;
  searchText = e.target.value.trim().toLowerCase();
  renderUsers(applyAllFilters());
});

selectInput.addEventListener("change", (e) => {
  console.log(e.target.value);
  selectedCity = e.target.value;
});
