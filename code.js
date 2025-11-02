const cards = document.querySelectorAll(".card");
const radios = document.querySelectorAll(".custom-radio");
const totalElement = document.getElementById("total");

cards.forEach((card, index) => {
  card.addEventListener("click", () => {

    cards.forEach(c => c.classList.remove("active"));
    radios.forEach(r => (r.checked = false));

    card.classList.add("active");
    radios[index].checked = true;


    const price = card.getAttribute("data-price");
    totalElement.textContent = parseFloat(price).toFixed(2);
  });
});
