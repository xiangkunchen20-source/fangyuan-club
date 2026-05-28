const text = {
  delta: "\u4e09\u89d2\u6d32\u884c\u52a8",
  lounge: "\u4f11\u95f2\u533a",
  activity: "\u5e97\u5185\u6d3b\u52a8",
  play: "\u966a\u73a9",
  trial: "\u4f53\u9a8c",
  fun1: "\u8da3\u54731",
  fun2: "\u8da3\u54732",
  exclusive: "\u4e13\u5c5e",
  knife: "\u8dd1\u5200",
  loungeHero: "\u4f11\u95f2\u533a",
  loungeSub: "\u5a31\u4e50\u966a\u73a9 / \u8bed\u97f3\u5f00\u9ed1 / \u8f7b\u677e\u4f53\u9a8c",
  loungeImage: "\u4f11\u95f2\u533a\u56fe\u6587\u5360\u4f4d",
  loungeTitle: "\u4f11\u95f2\u533a\u56fe\u6587\u9875",
  loungeCopy: "\u8fd9\u91cc\u540e\u7eed\u66ff\u6362\u4e3a\u4f11\u95f2\u533a\u6b63\u5f0f\u56fe\u7247\u548c\u6587\u6848\u3002\u5f53\u524d\u5148\u4fdd\u7559\u5355\u9875\u56fe\u6587\u7ed3\u6784\uff0c\u65b9\u4fbf\u4f60\u68c0\u67e5\u9875\u9762\u5c42\u7ea7\u548c\u9605\u8bfb\u6548\u679c\u3002",
  activityHero: "\u5e97\u5185\u6d3b\u52a8",
  activitySub: "\u9650\u65f6\u798f\u5229 / \u5957\u9910\u6d3b\u52a8 / \u8001\u5ba2\u56de\u9988",
  activityImage: "\u5e97\u5185\u6d3b\u52a8\u56fe\u6587\u5360\u4f4d",
  activityTitle: "\u6d3b\u52a8\u56fe\u6587\u9875",
  activityCopy: "\u8fd9\u91cc\u540e\u7eed\u66ff\u6362\u4e3a\u5e97\u5185\u6d3b\u52a8\u6b63\u5f0f\u56fe\u7247\u548c\u6d3b\u52a8\u8bf4\u660e\u3002\u5f53\u524d\u5148\u4fdd\u7559\u5355\u9875\u56fe\u6587\u7ed3\u6784\uff0c\u65b9\u4fbf\u4f60\u540e\u7eed\u9010\u6b65\u6362\u56fe\u3002",
  replaceLater: "\u540e\u7eed\u53ef\u66ff\u6362\u4e3a\u4f60\u7684\u6b63\u5f0f\u56fe\u7247\u548c\u6587\u6848"
};

const deltaCategories = {
  play: { label: text.play, images: ["play.jpg"] },
  trial: { label: text.trial, images: ["trial.jpg"] },
  fun1: { label: text.fun1, images: ["fun1.jpg"] },
  fun2: { label: text.fun2, images: ["fun2.jpg"] },
  exclusive: { label: text.exclusive, images: ["exclusive1.jpg", "exclusive2.jpg", "exclusive3.jpg"] },
  knife: { label: text.knife, images: ["knife.jpg"] }
};

const pages = {
  delta: {
    title: text.delta,
    type: "delta",
    categories: deltaCategories
  },
  lounge: {
    title: text.lounge,
    type: "single",
    theme: "theme-lounge",
    hero: text.loungeHero,
    sub: text.loungeSub,
    badge: "LOUNGE",
    image: text.loungeImage,
    sections: [{ title: text.loungeTitle, copy: text.loungeCopy }]
  },
  activity: {
    title: text.activity,
    type: "single",
    theme: "theme-activity",
    hero: text.activityHero,
    sub: text.activitySub,
    badge: "EVENT",
    image: text.activityImage,
    sections: [{ title: text.activityTitle, copy: text.activityCopy }]
  }
};

const modal = document.querySelector("#detailModal");
const modalTitle = document.querySelector("#modalTitle");
const detailTabs = document.querySelector("#detailTabs");
const posterContent = document.querySelector("#posterContent");
const closeModal = document.querySelector("#closeModal");
let activeCategoryKey = "play";

function imagePath(fileName) {
  return `assets/${fileName}`;
}

function renderImageStack(images) {
  posterContent.className = "long-poster image-stack";
  posterContent.innerHTML = images
    .map((fileName) => `<img class="detail-image" src="${imagePath(fileName)}" alt="${fileName}" />`)
    .join("");
}

function renderSinglePage(page) {
  detailTabs.innerHTML = "";
  posterContent.className = `long-poster ${page.theme}`;
  posterContent.innerHTML = `
    <section class="poster-hero">
      <div class="poster-badge">${page.badge}</div>
      <div class="poster-image">${page.image}</div>
      <h3>${page.hero}</h3>
      <p>${page.sub}</p>
    </section>
    <section class="poster-section light">
      <div class="poster-title">${page.sections[0].title}</div>
      <p class="poster-copy">${page.sections[0].copy}</p>
    </section>
    <footer class="poster-footer">
      <div>
        <strong>FANGYUAN CLUB</strong>
        <p>${text.replaceLater}</p>
      </div>
    </footer>
  `;
}

function renderDeltaTabs(page) {
  detailTabs.innerHTML = Object.entries(page.categories)
    .map(([key, category]) => `
      <button class="tab icon-tab ${key === activeCategoryKey ? "active" : ""}" data-category="${key}" type="button">
        ${category.label}
      </button>
    `)
    .join("");

  detailTabs.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategoryKey = tab.dataset.category;
      renderDeltaTabs(page);
      renderImageStack(page.categories[activeCategoryKey].images);
    });
  });
}

function openPage(key) {
  const page = pages[key];
  if (!page) return;
  modalTitle.textContent = page.title;

  if (page.type === "delta") {
    activeCategoryKey = "play";
    renderDeltaTabs(page);
    renderImageStack(page.categories[activeCategoryKey].images);
  } else {
    renderSinglePage(page);
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closePage() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".entry-card").forEach((button) => {
  button.addEventListener("click", () => openPage(button.dataset.page));
});

closeModal.addEventListener("click", closePage);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closePage();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closePage();
  }
});
