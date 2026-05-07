const apiNyckel = "ab0605fe";

const sokknapp = document.getElementById("sokknapp");
const sokfalt = document.getElementById("sokfalt");
const resultat = document.getElementById("resultat");

sokknapp.addEventListener("click", function() {
  const filmnamn = sokfalt.value;

  if (filmnamn === "") {
    resultat.innerHTML = "<p>Skriv ett filmnamn först!</p>";
    return;
  }

  const url = `https://www.omdbapi.com/?t=${filmnamn}&apikey=${apiNyckel}`;

  fetch(url)
    .then(function(svar) {
      return svar.json();
    })
    .then(function(data) {
      if (data.Response === "False") {
        resultat.innerHTML = "<p>Filmen hittades inte, försök igen!</p>";
        return;
      }

      resultat.innerHTML = `
        <div class="filmkort">
          <img src="${data.Poster}" alt="${data.Title}" />
          <div class="filminfo">
            <h2>${data.Title}</h2>
            <p>⭐ ${data.imdbRating}</p>
            <p>📅 ${data.Year}</p>
            <p>🎭 ${data.Genre}</p>
            <p>📖 ${data.Plot}</p>
          </div>
        </div>
      `;
    });
});