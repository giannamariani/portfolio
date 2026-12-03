const portfolioData = {
  hero: {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    alt: "Creative team collaborating around a table"
  },
  cards: [
    {
      image: "images/akko-thumbnail.png",
      href: "campaign-1.html",
      title: "AKKO DEVICE INSURANCE",
      alt: "AKKO device insurance campaign artwork"
    },
    {
      image: "images/thermacell-thumbnail.png",
      title: "THERMACELL"
    },
    {
      kind: "2030",
      title: "2030"
    },
    {
      image: "images/altra-thumbnail.png",
      href: "campaign-2.html",
      title: "ALTRA"
    },
    {
      image: "images/inkwell-thumbnail.png",
      title: "THE INKWELL BAKERY AND CAFE"
    },
    {
      kind: "2030",
      title: "2030"
    }
  ]
};

function renderHero() {
  const heroImage = document.getElementById("heroImage");
  if (heroImage) {
    heroImage.src = portfolioData.hero.image;
    heroImage.alt = portfolioData.hero.alt;
  }
}

function renderCards() {
  const cardGrid = document.getElementById("cardGrid");
  if (!cardGrid) return;

  cardGrid.innerHTML = portfolioData.cards
    .map((card) => {
      const cardTag = card.href ? "a" : "div";
      const cardAttributes = card.href
        ? `href="${card.href}" aria-label="Open ${card.title} project in a new tab" target="_blank" rel="noopener noreferrer"`
        : `aria-label="${card.title} project preview"`;
      const media = card.image
        ? `<img class="card-image" src="${card.image}" alt="${card.alt || `${card.title} campaign artwork`}" />`
        : `<div class="card-image card-placeholder card-placeholder--${card.kind}" role="img" aria-label="${card.title} project artwork preview"><span>${card.title}</span></div>`;

      return `
        <${cardTag} class="card" ${cardAttributes}>
          ${media}
          <div class="card-body">
            <h3 class="card-title">${card.title}</h3>
          </div>
        </${cardTag}>
      `;
    })
    .join("");
}

function renderPortfolio() {
  renderHero();
  renderCards();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderPortfolio);
} else {
  renderPortfolio();
}
