"use strict";

const API_URL = "https://jsonplaceholder.typicode.com";

const btn = document.querySelector("#fetch_btn");
const container = document.querySelector("#users_container");
const loadingText = document.querySelector("#laoding_state");
const emptyText = document.querySelector("#empty_state");
const searchInput = document.querySelector(".search__input");
const selectInput = document.querySelector(".city-select");
const sortSelectInput = document.querySelector(".sort-select");

let users = [];
const globalFilter = {
  query: searchInput.value || "",
  selectedCity: selectInput.value || "all",
  sort: sortSelectInput.value || "name",
};

const filterUsersBySearch = (users) => {
  return users.filter(
    (user) =>
      user.name.toLowerCase().includes(globalFilter.query) ||
      user.email.toLowerCase().includes(globalFilter.query) ||
      user.address.city.toLowerCase().includes(globalFilter.query) ||
      user.username.toLowerCase().includes(globalFilter.query) ||
      user.company.name.toLowerCase().includes(globalFilter.query),
  );
};

const filterUsersByCity = (users) => {
  return globalFilter.selectedCity === "all"
    ? users
    : users.filter(
        (user) =>
          user.address.city.toLowerCase() ===
          globalFilter.selectedCity.toLowerCase(),
      );
};

const sortUsers = (users) => {
  return users.toSorted((a, b) => {
    const sortType = globalFilter.sort;
    if (sortType === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortType === "username") {
      return a.username.localeCompare(b.username);
    }

    if (sortType === "city") {
      return a.address.city.localeCompare(b.address.city);
    }

    return a.company.name.localeCompare(b.company.name);
  });
};

const renderUsers = (data) => {
  container.innerHTML = "";
  if (data.length === 0) {
    emptyText.style.display = "block";
    return;
  }
  emptyText.style.display = "none";
  const fragment = document.createDocumentFragment();
  data.forEach((user) => {
    const card = document.createElement("div");
    card.innerHTML = `
        <div id=${user.id} class="user-card">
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
        </div>
      `;
    const userCardWrapper = card.querySelector(".user-card");
    const addToFavoriteBtn = document.createElement("button");
    const favorites = localStorage.getItem("favorites");
    addToFavoriteBtn.addEventListener("click", (e) => {
      if (favorites === null) {
        localStorage.setItem("favorites", JSON.stringify([user.id]));
        return;
      }
      const parsedData = JSON.parse(favorites);
      localStorage.setItem(
        "favorites",
        JSON.stringify(
          parsedData.includes(user.id)
            ? parsedData.filter((id) => id !== user.id)
            : [...parsedData, user.id],
        ),
      );
      renderUsers(data);
    });
    addToFavoriteBtn.textContent =
      favorites === null || !JSON.parse(favorites).includes(user.id)
        ? "Додати до обране"
        : "Видалити з обране";
    addToFavoriteBtn.classList.add("user-card__favorite-btn");
    userCardWrapper.append(addToFavoriteBtn);
    fragment.append(card);
  });

  container.append(fragment);
};

const applyAllFilters = () => {
  let filteredUsers = [...users];

  filteredUsers = filterUsersBySearch(filteredUsers);
  filteredUsers = filterUsersByCity(filteredUsers);
  filteredUsers = sortUsers(filteredUsers);

  renderUsers(filteredUsers);
};

const fetchGetUsers = async (search = "") => {
  container.innerHTML = "";
  loadingText.style.display = "block";

  try {
    const response = await fetch(`${API_URL}/users`);
    users = await response.json();
    renderUsers(users);
  } catch (err) {
    console.error(err);
    container.append("Failed to load users.");
  } finally {
    loadingText.style.display = "none";
  }
};

btn.addEventListener("click", () => {
  fetchGetUsers();
});

searchInput.addEventListener("input", (e) => {
  if (!users.length) return;
  globalFilter.query = e.target.value.toLowerCase().trim();
  applyAllFilters();
});

selectInput.addEventListener("change", (e) => {
  globalFilter.selectedCity = e.target.value;
  applyAllFilters();
});

sortSelectInput.addEventListener("change", (e) => {
  globalFilter.sort = e.target.value;
  applyAllFilters();
});
