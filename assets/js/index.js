let allSections = document.querySelectorAll("section");
let allLinks = document.querySelectorAll("nav a");

//start scrollspy //
window.addEventListener("scroll", function () {
  scrollspy();
});

scrollspy();

function scrollspy() {
  let targetSection;

  for (let i = 0; i < allSections.length; i++) {
    if (scrollY >= allSections[i].offsetTop) {
      targetSection = allSections[i].getAttribute("id");
    }
  }

  for (let i = 0; i < allLinks.length; i++) {
    if (allLinks[i].getAttribute("href") === `#${targetSection}`) {
      allLinks[i].classList.add("active");
    } else {
      allLinks[i].classList.remove("active");
    }
  }
}

// end scrollspy //

// start Darkmode

if (localStorage.getItem("mode")) {
  if (localStorage.getItem("mode") == "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

document
  .getElementById("theme-toggle-button")
  .addEventListener("click", function () {
    document.querySelector("html").classList.toggle("dark");

    if (localStorage.getItem("mode") == "dark") {
      localStorage.setItem("mode", "light");
    } else {
      localStorage.setItem("mode", "dark");
    }
  });
// end Darkmode

// start sidebar //
document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
    document.getElementById("settings-toggle").classList.toggle("show");
  });

// change fonts //
let fontsBtn = document.querySelectorAll(".my-fonts button");

function removeAllFonts() {
  document.body.classList.remove(
    "font-tajawal",
    "font-cairo",
    "font-alexandria",
  );
}

if (localStorage.getItem("font")) {
  let currentFont = localStorage.getItem("font");

  removeAllFonts();
  document.body.classList.add(`font-${currentFont}`);

  fontsBtn.forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.getAttribute("data-font") === currentFont,
    );
  });
}

fontsBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    let selectedFont = btn.getAttribute("data-font");

    removeAllFonts();
    document.body.classList.add(`font-${selectedFont}`);

    fontsBtn.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    localStorage.setItem("font", selectedFont);
  });
});

//  change Colors //

let colorsGrid = document.getElementById("theme-colors-grid");

let themes = [
  {
    name: "Purple Blue",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#a855f7",
  },
  {
    name: "Pink Orange",
    primary: "#ec4899",
    secondary: "#f97316",
    accent: "#fb923c",
  },
  {
    name: "Green Emerald",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
  },
  {
    name: "Blue Cyan",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#22d3ee",
  },
  {
    name: "Red Rose",
    primary: "#ef4444",
    secondary: "#f43f5e",
    accent: "#fb7185",
  },
  {
    name: "Amber Orange",
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#fbbf24",
  },
];
const defaultTheme = themes[0];

themes.forEach((color) => {
  let btn = document.createElement("button");
  btn.className = "w-10 h-10 rounded-full border-2 border-white";
  btn.style.backgroundColor = color.primary;
  colorsGrid.appendChild(btn);

  btn.addEventListener("click", function () {
    setColors(color);
    localStorage.setItem("theme", JSON.stringify(color));
  });
});
if (localStorage.getItem("theme")) {
  var currentColor = JSON.parse(localStorage.getItem("theme"));
  setColors(currentColor);
} else {
  setColors(defaultTheme);
}
function setColors(color) {
  document.documentElement.style.setProperty("--color-primary", color.primary);
  document.documentElement.style.setProperty(
    "--color-secondary",
    color.secondary,
  );
  document.documentElement.style.setProperty("--color-accent", color.accent);
}
let resetBtn = document.getElementById("reset-settings");
resetBtn.addEventListener("click", function () {
  setColors(defaultTheme);
  localStorage.removeItem("theme");
});

//start navs and tabs

let allTabs = document.querySelectorAll("#portfolio-filters button");
let allCards = document.querySelectorAll(".portfolio-item ");
for (let i = 0; i < allTabs.length; i++) {
  allTabs[i].addEventListener("click", () => {
    let filter = allTabs[i].getAttribute("data-filter");
    for (let x = 0; x < allTabs.length; x++) {
      allTabs[x].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );
    }

    allTabs[i].classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
    );
    for (let i = 0; i < allCards.length; i++) {
      allCards[i].style.transition = " opacity 0.3s, transform 0.3s";
      allCards[i].style.transform = "scale(0.4)";
      allCards[i].style.opacity = "0";

      setTimeout(() => {
        allCards[i].style.display = "none";
      }, 400);
      let category = allCards[i].getAttribute("data-category");
      if (filter == category || filter == "all") {
        setTimeout(() => {
          allCards[i].style.display = "block";
          setTimeout(() => {
            allCards[i].style.transition = " opacity 0.3s, transform 0.3s";
            allCards[i].style.transform = "scale(1)";
            allCards[i].style.opacity = "1";
          }, 100);
        }, 400);
      }
    }
  });
}

//end navs and tabs

// start slider
let cardwidth = document.querySelector(".testimonial-card").offsetWidth;
let index = 0;
let indicators = document.querySelectorAll(".carousel-indicator");
let totalSlides = indicators.length;
document.getElementById("next-testimonial").addEventListener("click", () => {
  index++;
  if (index == 4) {
    index = 0;
  }
  update();
});

document.getElementById("prev-testimonial").addEventListener("click", () => {
  index--;
  if (index < 0) {
    index = 3;
  }
  update();
});
function update() {
  document.getElementById("testimonials-carousel").style.transform =
    `translateX(${cardwidth * index}px)`;
}
indicators.forEach((indicator) => {
  indicator.addEventListener("click", () => {
    index = Number(indicator.dataset.index);
    update();
  });
});
// end slider
