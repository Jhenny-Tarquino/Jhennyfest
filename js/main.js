const lineup = [
  {
    date: "Viernes 18 de septiembre | Dia Pop",
    artist: "Justin Bieber",
    description: "Pop internacional, visuales cinematograficos y teloneros de pop latino para abrir el festival con energia total.",
    openers: ["Marama", "Piso 21"],
    image: "https://media.glamour.mx/photos/677fea220aa5b547869e0a15/1:1/w_1879,h_1879,c_limit/justin-bieber-corona-capital-2025.jpg"
  },
  {
    date: "Sabado 19 de septiembre | Dia Trap",
    artist: "Bad Bunny",
    description: "Trap, urbano, bajos fuertes, pantallas gigantes y coros para todo el campo.",
    openers: ["Duki", "Lit Killah"],
    image: "https://thebestofdr.do/wp-content/uploads/2025/11/bad-bunny-concierto-republica-dominicana-2025-1200x630.jpg"
  },
  {
    date: "Domingo 20 de septiembre | Noche Reggaeton Latino",
    artist: "Maluma",
    description: "Reggaeton tropical, pop latino y una puesta en escena elegante para bailar hasta tarde.",
    openers: ["J Balvin", "Nicky Jam"],
    image: "https://purovinotinto.com/wp-content/uploads/2023/07/Maluma-I.jpg"
  },
  {
    date: "Lunes 21 de septiembre | Noche de Despecho",
    artist: "Feid",
    description: "Perreo romantico, canciones para dedicar y coros con todo el publico.",
    openers: ["Marco Antonio Solis", "Turromanticos"],
    image: "https://www.billboard.com/wp-content/uploads/2022/10/feid-performs-aug-2022-billboard-1548.jpg"
  },
  {
    date: "Martes 22 de septiembre | Noche Pop Global",
    artist: "Rihanna",
    description: "Cierre poderoso con pop, dancehall y una produccion de gran escala.",
    openers: ["Dua Lipa", "The Weeknd"],
    image: "https://hips.hearstapps.com/hmg-prod/images/rihanna-performs-live-onstage-at-white-river-state-park-on-news-photo-1674043292.jpg?crop=0.72559xw:1xh;center,top&resize=640:*"
  }
];

const afters = [
  {
    zone: "Zona Norte",
    name: "Euphoria",
    description: "After con luces intensas, DJs de reggaeton, cumbia remix y hits pop. Ideal para grupos grandes que quieren seguir bailando.",
    tags: ["Cumbia remix", "Reggaeton", "02:00 - 05:00"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY59hTBqPkAiAIvQ-eBkxBU7SfqYt_PMiZ2w&s"
  },
  {
    zone: "Cala Cala",
    name: "Alice Park",
    description: "Ambiente premium con bajos fuertes, mesas lounge y una pista enfocada en trap latino, guaracha y reggaeton.",
    tags: ["Cumbia urbana", "Guaracha", "01:30 - 05:00"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjvlrF5DMUMeG1a5XnUxZ5jql7DfV8bHi_TA&s"
  },
  {
    zone: "Recoleta",
    name: "Noma",
    description: "After elegante con terraza, sesiones de DJ, hits latinos y un cierre mas relajado para cantar con amigos.",
    tags: ["Terraza", "Pop latino", "00:30 - 04:00"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcw-DHNjUJvfYs6U5aqLXpVPJ6gPr_UE2X7Q&s"
  },
  {
    zone: "Queru Queru",
    name: "Mamba",
    description: "After intenso con pista llena, cumbia sonidera, reggaeton y zona especial para cumpleanos.",
    tags: ["Cumbia sonidera", "Foto spots", "02:00 - 05:30"],
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80"
  }
];

const experiences = [
  {
    text: "Vista elevada al escenario principal, barra exclusiva, zonas de descanso y acceso rapido.",
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1000&q=80",
    alt: "Personas disfrutando un festival al atardecer"
  },
  {
    text: "Stands de ropa, lentes, brillos, peinados express y accesorios para armar tu look festivalero.",
    image: "https://s03.s3c.es/imag/_v0/1200x655/1/c/7/HM.jpg",
    alt: "Moda colorida para festival"
  },
  {
    text: "Cabinas con camaras lentas, luces rosas y videos listos para compartir despues de cada show.",
    image: "https://media.istockphoto.com/id/1478375497/es/foto/amigos-bailando-en-el-festival.jpg?s=612x612&w=0&k=20&c=TUn6SOhc78BBX7hdOPKveJ-VCjvTlk_6i6tdBPlUSZM=",
    alt: "Publico grabando luces de concierto"
  },
  {
    text: "Una atraccion iluminada para ver el festival desde arriba cuando cae la noche.",
    image: "https://media.cnn.com/api/v1/images/stellar/prod/cnne-519511-conoce-la-rueda-de-la-fortuna-mas-alta-del-mundo.jpg?c=original",
    alt: "Atraccion iluminada de noche"
  }
];

document.querySelectorAll(".day-tab").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = lineup[Number(button.dataset.day)];
    document.querySelectorAll(".day-tab").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");

    const date = document.getElementById("lineupDate");
    const artist = document.getElementById("lineupArtist");
    const description = document.getElementById("lineupDescription");
    const openers = document.getElementById("lineupOpeners");
    const image = document.getElementById("lineupImage");

    if (date && artist && description && image) {
      date.textContent = selected.date;
      artist.textContent = selected.artist;
      description.textContent = selected.description;
      if (openers) {
        openers.innerHTML = selected.openers.map((opener) => `<span>${opener}</span>`).join("");
      }
      image.src = selected.image;
      image.alt = `Escenario de ${selected.artist}`;
    }
  });
});

document.querySelectorAll(".accordion-button-custom").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".accordion-button-custom").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const text = document.getElementById("experienceText");
    const image = document.getElementById("experienceImage");
    const selected = experiences[Number(button.dataset.panel)];
    if (text) {
      text.textContent = selected.text;
    }
    if (image) {
      image.src = selected.image;
      image.alt = selected.alt;
    }
  });
});

const themeCarousel = document.getElementById("themeCarousel");
document.getElementById("themePrev")?.addEventListener("click", () => {
  themeCarousel?.scrollBy({ left: -320, behavior: "smooth" });
});
document.getElementById("themeNext")?.addEventListener("click", () => {
  themeCarousel?.scrollBy({ left: 320, behavior: "smooth" });
});

const countdown = document.querySelector("[data-countdown]");
if (countdown) {
  const target = new Date(countdown.dataset.countdown).getTime();
  const days = document.getElementById("days");
  const hours = document.getElementById("hours");
  const minutes = document.getElementById("minutes");
  const seconds = document.getElementById("seconds");

  const updateCountdown = () => {
    const distance = Math.max(0, target - Date.now());
    const dayValue = Math.floor(distance / 86400000);
    const hourValue = Math.floor((distance % 86400000) / 3600000);
    const minuteValue = Math.floor((distance % 3600000) / 60000);
    const secondValue = Math.floor((distance % 60000) / 1000);

    days.textContent = String(dayValue).padStart(2, "0");
    hours.textContent = String(hourValue).padStart(2, "0");
    minutes.textContent = String(minuteValue).padStart(2, "0");
    seconds.textContent = String(secondValue).padStart(2, "0");
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

const playPreview = document.getElementById("playPreview");
if (playPreview && window.bootstrap) {
  playPreview.addEventListener("click", () => {
    const modal = new bootstrap.Modal(document.getElementById("previewModal"));
    modal.show();
  });
}

const ticketType = document.getElementById("ticketType");
const ticketQty = document.getElementById("ticketQty");
const ticketTotal = document.getElementById("ticketTotal");
const purchaseSummary = document.getElementById("purchaseSummary");

function getTicketLabel() {
  if (!ticketType) {
    return "Entrada";
  }
  return ticketType.options[ticketType.selectedIndex]?.text || "Entrada";
}

function updateTotal() {
  if (!ticketType || !ticketQty || !ticketTotal) {
    return;
  }
  const total = Number(ticketType.value) * Number(ticketQty.value || 1);
  ticketTotal.textContent = `Bs ${total}`;
  if (purchaseSummary) {
    purchaseSummary.textContent = `${getTicketLabel()} x${ticketQty.value || 1} - Bs ${total}`;
  }
}

document.querySelectorAll(".select-ticket").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".ticket-card");
    if (ticketType && card) {
      ticketType.value = card.dataset.price;
      const matchingOption = Array.from(ticketType.options).find((option) => option.text === card.dataset.ticket);
      if (matchingOption) {
        ticketType.value = matchingOption.value;
        matchingOption.selected = true;
      }
      updateTotal();
      document.querySelector(".checkout-panel")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
});

ticketType?.addEventListener("change", updateTotal);
ticketQty?.addEventListener("input", updateTotal);
updateTotal();

document.getElementById("checkoutForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  updateTotal();
  if (window.bootstrap && document.getElementById("buyerModal")) {
    new bootstrap.Modal(document.getElementById("buyerModal")).show();
    return;
  }
  document.getElementById("confirmation").textContent = "Completa tus datos para finalizar la compra.";
});

document.getElementById("buyerForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const buyerName = document.getElementById("buyerName")?.value || "Comprador";
  const confirmation = document.getElementById("confirmation");
  const modalElement = document.getElementById("buyerModal");
  if (confirmation) {
    confirmation.textContent = `Compra reservada para ${buyerName}. Te enviaremos el codigo de ingreso al correo registrado.`;
  }
  if (window.bootstrap && modalElement) {
    bootstrap.Modal.getInstance(modalElement)?.hide();
  }
});

document.querySelectorAll(".after-option").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = afters[Number(button.dataset.after)];
    document.querySelectorAll(".after-option").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const zone = document.getElementById("afterZone");
    const name = document.getElementById("afterName");
    const description = document.getElementById("afterDescription");
    const tags = document.getElementById("afterTags");
    const image = document.getElementById("afterImage");
    const confirmation = document.getElementById("afterConfirmation");

    if (zone && name && description && tags && image) {
      zone.textContent = selected.zone;
      name.textContent = selected.name;
      description.textContent = selected.description;
      tags.innerHTML = selected.tags.map((tag) => `<span>${tag}</span>`).join("");
      image.src = selected.image;
      image.alt = `Ambiente de ${selected.name}`;
    }

    if (confirmation) {
      confirmation.textContent = "";
    }
  });
});

document.getElementById("afterReserve")?.addEventListener("click", () => {
  const name = document.getElementById("afterName")?.textContent || "este after";
  const confirmation = document.getElementById("afterConfirmation");
  if (confirmation) {
    confirmation.textContent = `Listo. Elegiste ${name} para continuar la noche despues del concierto.`;
  }
});
