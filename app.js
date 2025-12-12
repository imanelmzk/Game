// === SEARCH FUNCTIONALITY =====
const searchInput = document.querySelector(".SearchBar input");
const cards = document.querySelectorAll(".trendingCrad .card");

searchInput.addEventListener("input", () =>{
    const search = searchInput.value.toLowerCase();

    cards.forEach(card => {
        const gameTitle = card.querySelector("h3").textContent.toLowerCase();

        if(gameTitle.includes(search)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }
    });
});