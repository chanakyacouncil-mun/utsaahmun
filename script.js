
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {

  navigation.classList.toggle("active");

  const isOpen = navigation.classList.contains("active");

  menuButton.textContent = isOpen ? "×" : "☰";

  menuButton.setAttribute("aria-expanded", isOpen);

});

navigation.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navigation.classList.remove("active");

    menuButton.textContent = "☰";

    menuButton.setAttribute("aria-expanded", "false");

  });

});
