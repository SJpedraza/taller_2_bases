const athletes = [ 
 { id: 1, user: "jUAn pErez", status: "inactive", points: 45 },
 { id: 2, user: "mArIa gArCiA", status: "active", points: 88 },
 { id: 3, user: "cArLoS rOdrIguEz", status: "inactive", points: 12 },
 { id: 4, user: "lUciA fErNAnDeZ", status: "active", points: 95 },
 { id: 5, user: "pAbLo mArTiN", status: "inactive", points: 30 }
];


function getAthletes() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(athletes);
    }, 1200);
  });
}

async function loadDashboard() {
  const container = document.getElementById("athletes-container");
  container.innerHTML = "<p>Cargando atletas...</p>";

  try {
    const users = await getAthletes();

    const withNames = users.map((athlete) => {
      athlete.user  = athlete.user.toUpperCase();
      athlete.level = athlete.points > 50 ? "Elite" : "Amateur";
      return athlete;
    });

    const cards = withNames.map((athlete) => {
      const card = document.createElement("div");
      card.classList.add("card");

      if (athlete.status === "active") card.classList.add("active");

      card.innerHTML = `
        <h3>${athlete.user}</h3>
        <p>Puntos: ${athlete.points}</p>
        <p>Nivel: ${athlete.level}</p>
        <p class="status-text">Estado: ${athlete.status}</p>
        <button>Activar</button>
      `;

      const btn = card.querySelector("button");
      btn.addEventListener("click", () => {
        athlete.status = "active";
        card.classList.add("active");
        card.querySelector(".status-text").textContent = "Estado: active";
        btn.disabled = true;
        btn.textContent = "✔ Activado";
      });

      return card;
    });
    container.innerHTML = "";
    cards.forEach(card => container.appendChild(card));

  } catch (error) {
    container.innerHTML = `<p>Error al cargar: ${error}</p>`;
    console.error("Falló la API:", error);
  }
}

loadDashboard();