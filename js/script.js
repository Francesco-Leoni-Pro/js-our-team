// ARRAY dei membri del team
const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "../assets/img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "../assets/img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "../assets/img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "../assets/img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "../assets/img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "../assets/img/female3.png"
  }
];

// SELEZIONO il contenitore principale (id="teamContainer")
const container = document.getElementById("teamContainer");

// CICLO per creare una card per ogni membro
teamMembers.forEach(member => {
  const card = document.createElement("div");
  card.classList.add("col-sm-6", "col-md-4", "col-lg-4", "mb-4");

  card.innerHTML = `
    <div class="card bg-dark text-white shadow-sm border-0 d-flex flex-row align-items-center">
      <img src="${member.img}" class="team-img me-3" alt="${member.name}">
      <div>
        <h5 class="mb-1 fw-bold text-white">${member.name.toUpperCase()}</h5>
        <p class="mb-1">${member.role}</p>
        <small class="text-primary">${member.email}</small>
      </div>
    </div>
  `;

  container.appendChild(card);
});