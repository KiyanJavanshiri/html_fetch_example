"use strict";

const API_URL = "https://jsonplaceholder.typicode.com";

const btn = document.querySelector("#fetch_btn");
const container = document.querySelector("#users_container");
const loadingText = document.querySelector("#laoding_state");

const fetchGetUsers = async () => {
  container.innerHTML = "";
  loadingText.style.display = "block";

  try {
    const response = await fetch(`${API_URL}/users`);
    const data = await response.json();

    const fragment = document.createDocumentFragment();
    data.forEach((user) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = `${user.name}`;
      fragment.append(paragraph);
    });

    container.append(fragment);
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
