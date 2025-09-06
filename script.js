const form = document.querySelector("form");
const username = document.querySelector('input[placeholder="Name"]');
const role = document.querySelector('input[placeholder="Role"]');
const bio = document.querySelector('textarea[placeholder="Bio"]');
const photoURL = document.querySelector('input[placeholder="Photo URL"]');
const submitBtn = document.querySelector('button[type="submit"]');
const cards = document.querySelector(".cards");
const removeUserBtn = document.querySelector(".user-remove-btn");

const userManager = {
  users: [],
  init: function () {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.addUser();
      this.renderUi();
    });
  },
  addUser: function () {
    this.users.push({
      username: username.value,
      role: role.value,
      bio: bio.value,
      photoURL: photoURL.value,
    });
    form.reset();
  },
  renderUi: function () {
    cards.innerHTML = "";
    this.users.forEach((user) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <div class="user-remove-btn">X</div>
        <img src="${user.photoURL}" alt="John Doe">
        <h3>${user.username}</h3>
        <p class="role">${user.role}</p>
        <p class="bio">${user.bio}</p>
        `;
      cards.appendChild(card);
    });
  },
  removeUser: function () {},
};
userManager.init();
