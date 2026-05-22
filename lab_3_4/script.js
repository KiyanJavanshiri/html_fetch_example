"use strict";

const API_URL = "https://dummyjson.com";

const getUsersBtn = document.querySelector("#fetch-btn");
const loadingText = document.querySelector("#loading-text");
const container = document.querySelector("#users-container");
const searchForm = document.querySelector(".search__form");
const addUserBtn = document.querySelector(".create__btn");

const renderUsers = (data) => {
  container.innerHTML = "";

  const fragment = document.createDocumentFragment();
  data.users.forEach((user) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
        <div>
            <div class="card__header">
                <div class="card__avatar">${user.firstName[0]}${user.lastName[0]}</div>
                <div>
                    <h2 class="card__name">${user.firstName} ${user.lastName}</h2>
                    <p class="card__id">ID: ${user.id}</p>
                </div>
            </div>

            <div class="card__body">
                <p class="card__item"><span>Email:</span> ${user.email}</p>
                <p class="card__item"><span>Phone:</span> ${user.phone}</p>
                <p class="card__item"><span>Age:</span> ${user.age}</p>
            </div>

            <div class="card__actions">
                <button class="card__btn card__btn--edit">Edit</button>
                <button class="card__btn card__btn--delete">Delete</button>
            </div>
        </div>
        `;
    fragment.append(card);
  });
  container.append(fragment);
};

const renderNotificationModal = (message = "") => {
  const modalTemplate = document.querySelector("#notification__modal");
  const modal = modalTemplate.content.cloneNode(true);

  modal.querySelector(".notify__close").addEventListener("click", () => {
    document.querySelector(".notify").remove();
  });

  modal.querySelector(".notify__message").textContent = message;

  container.append(modal);

  setTimeout(() => {
    document.querySelector(".notify").remove();
  }, 2000);
};

const createUser = async (user) => {
  try {
    const response = await fetch(`${API_URL}/users/add`, {
      method: "POST",
      body: JSON.stringify(user),
    });

    renderNotificationModal("User created successfully.");
  } catch (ex) {
    console.error(ex);
    renderNotificationModal("something went wrong, try again.");
  }
};

const renderModal = () => {
  const formModalTemplate = document.querySelector("#form__modal");
  const modal = formModalTemplate.content.cloneNode(true);
  document.body.style.overflow = "hidden";
  modal.getElementById("closeModal").addEventListener("click", () => {
    document.querySelector(".modal").remove();
    document.body.style.overflow = "";
  });
  modal.querySelector(".user-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const body = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      age: formData.get("age"),
      email: formData.get("email"),
    };
    createUser(body);
    document.querySelector(".modal").remove();
  });
  container.append(modal);
};

const fetchGetUsers = async (search = "") => {
  try {
    loadingText.style.display = "block";

    const response = await fetch(
      `${API_URL}/users/search?limit=10&q=${search}`,
    );
    const data = await response.json();

    renderUsers(data);
  } catch (ex) {
    console.error(ex);
    container.innerHTML = "<p>Failed to load users</p>";
  } finally {
    loadingText.style.display = "none";
  }
};

getUsersBtn.addEventListener("click", (e) => {
  fetchGetUsers();
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const field = e.target.querySelector(".search__field");
  fetchGetUsers(field.value.trim());
});

addUserBtn.addEventListener("click", (e) => {
  renderModal();
});
