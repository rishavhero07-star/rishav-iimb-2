/* =========================================================
   NOIR RESTAURANT — INTERACTIONS
   This script uses plain JavaScript (no framework required).
   ========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // 01. Select commonly used page elements.
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");

  // 02. Mobile navigation open / close.
  function closeNavigation() {
    if (!menuToggle || !primaryNav) return;

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  function openNavigation() {
    if (!menuToggle || !primaryNav) return;

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");
    primaryNav.classList.add("is-open");
    document.body.classList.add("nav-open");
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeNavigation();
      } else {
        openNavigation();
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeNavigation();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeNavigation();
      }
    });
  }

  // 03. Scroll effects: sticky header, progress line and back-to-top.
  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollableHeight > 0 ? (scrollTop / scrollableHeight) * 100 : 0;

    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 35);
    }

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 550);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // 04. Highlight the navigation link for the section in view.
  const pageSections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && pageSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const currentId = entry.target.id;

          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${currentId}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    pageSections.forEach((section) => sectionObserver.observe(section));
  }

  // 05. Reveal elements when they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // 06. Menu data: 51 editable sample dishes across four categories.
  // Change names, descriptions and prices here to customize the restaurant.
  const menuItems = [
    {name:"Tomato & burrata",category:"starters",price:12,description:"Heirloom tomato, creamy burrata, basil oil and toasted sourdough.",image:"images/01-tomato-burrata.webp"},
    {name:"Crispy calamari",category:"starters",price:14,description:"Lightly crisp calamari, lemon, parsley and house aioli.",image:"images/02-crispy-calamari.webp"},
    {name:"Wild mushroom soup",category:"starters",price:11,description:"Slow-simmered mushrooms, thyme cream and toasted crumbs.",image:"images/03-wild-mushroom-soup.webp"},
    {name:"Truffle fries",category:"starters",price:9,description:"Golden fries, truffle oil, parmesan and fresh herbs.",image:"images/04-truffle-fries.webp"},
    {name:"Garlic butter prawns",category:"starters",price:16,description:"Pan-seared prawns with garlic butter and warm bread.",image:"images/05-garlic-butter-prawns.webp"},
    {name:"Roasted pumpkin salad",category:"starters",price:12,description:"Roasted pumpkin, baby leaves, seeds and citrus dressing.",image:"images/06-roasted-pumpkin-salad.webp"},
    {name:"Bruschetta trio",category:"starters",price:10,description:"Toasted sourdough with tomato, olive and whipped ricotta.",image:"images/07-bruschetta-trio.webp"},
    {name:"Crispy chicken bites",category:"starters",price:13,description:"Golden chicken pieces with smoked paprika dip.",image:"images/08-crispy-chicken-bites.webp"},
    {name:"Beetroot carpaccio",category:"starters",price:11,description:"Thin-sliced beetroot, goat cheese and candied walnuts.",image:"images/09-beetroot-carpaccio.webp"},
    {name:"Paneer tikka skewers",category:"starters",price:13,description:"Charred paneer, peppers and mint-yogurt dressing.",image:"images/10-paneer-tikka-skewers.webp"},
    {name:"Classic Caesar salad",category:"starters",price:12,description:"Romaine lettuce, parmesan, croutons and Caesar dressing.",image:"images/11-classic-caesar-salad.webp"},
    {name:"Stuffed mushrooms",category:"starters",price:12,description:"Baked mushrooms filled with herbs, cheese and breadcrumbs.",image:"images/12-stuffed-mushrooms.webp"},
    {name:"Spinach cheese croquettes",category:"starters",price:11,description:"Crisp croquettes with spinach, cheese and pepper dip.",image:"images/13-spinach-cheese-croquettes.webp"},
    {name:"Sweet corn fritters",category:"starters",price:10,description:"Pan-fried corn fritters with a fresh herb salsa.",image:"images/14-sweet-corn-fritters.webp"},
    {name:"Charred broccoli",category:"starters",price:10,description:"Fire-charred broccoli, toasted almonds and lemon.",image:"images/15-charred-broccoli.webp"},
    {name:"Wild mushroom risotto",category:"mains",price:21,description:"Slow-stirred arborio rice, wild mushrooms, herbs and parmesan.",image:"images/16-wild-mushroom-risotto.webp"},
    {name:"Herb-roasted chicken",category:"mains",price:24,description:"Roasted chicken, seasonal vegetables and a rich pan jus.",image:"images/17-herb-roasted-chicken.webp"},
    {name:"Grilled salmon",category:"mains",price:27,description:"Fresh salmon, lemon butter and garden vegetables.",image:"images/18-grilled-salmon.webp"},
    {name:"Classic beef steak",category:"mains",price:32,description:"Grilled steak, rosemary potatoes and peppercorn sauce.",image:"images/19-classic-beef-steak.webp"},
    {name:"Margherita pizza",category:"mains",price:18,description:"Tomato, mozzarella, basil and a crisp stone-baked base.",image:"images/20-margherita-pizza.webp"},
    {name:"Four cheese pasta",category:"mains",price:20,description:"Penne tossed in a creamy blend of four cheeses.",image:"images/21-four-cheese-pasta.webp"},
    {name:"Lemon herb sea bass",category:"mains",price:28,description:"Pan-seared sea bass with lemon herbs and greens.",image:"images/22-lemon-herb-sea-bass.webp"},
    {name:"Charred vegetable plate",category:"mains",price:19,description:"Seasonal vegetables, whipped tahini and fragrant herbs.",image:"images/23-charred-vegetable-plate.webp"},
    {name:"Chicken alfredo",category:"mains",price:22,description:"Fettuccine, grilled chicken and parmesan cream sauce.",image:"images/24-chicken-alfredo.webp"},
    {name:"Roasted vegetable lasagne",category:"mains",price:20,description:"Layered pasta, roasted vegetables and slow-cooked tomato sauce.",image:"images/25-roasted-vegetable-lasagne.webp"},
    {name:"NOIR house burger",category:"mains",price:23,description:"House patty, aged cheese, lettuce and signature sauce.",image:"images/26-noir-house-burger.webp"},
    {name:"Pesto penne",category:"mains",price:19,description:"Penne pasta, basil pesto, cherry tomatoes and parmesan.",image:"images/27-pesto-penne.webp"},
    {name:"Lamb chops",category:"mains",price:31,description:"Grilled lamb chops, rosemary jus and creamy mash.",image:"images/28-lamb-chops.webp"},
    {name:"Paneer makhani bowl",category:"mains",price:19,description:"Paneer in a rich tomato sauce with fragrant basmati rice.",image:"images/29-paneer-makhani-bowl.webp"},
    {name:"Crispy fish and chips",category:"mains",price:22,description:"Golden battered fish, seasoned chips and tartar sauce.",image:"images/30-crispy-fish-and-chips.webp"},
    {name:"Miso glazed tofu",category:"mains",price:18,description:"Miso-glazed tofu, sesame greens and steamed rice.",image:"images/31-miso-glazed-tofu.webp"},
    {name:"Slow-cooked short ribs",category:"mains",price:30,description:"Tender slow-cooked beef ribs with silky potato mash.",image:"images/32-slow-cooked-short-ribs.webp"},
    {name:"Garden pesto pizza",category:"mains",price:19,description:"Basil pesto, mozzarella, zucchini and roasted peppers.",image:"images/33-garden-pesto-pizza.webp"},
    {name:"Chicken biryani",category:"mains",price:20,description:"Aromatic basmati rice, spiced chicken and cooling raita.",image:"images/34-chicken-biryani.webp"},
    {name:"Chocolate fondant",category:"desserts",price:10,description:"Warm chocolate cake with a soft centre and vanilla cream.",image:"images/35-chocolate-fondant.webp"},
    {name:"New York cheesecake",category:"desserts",price:9,description:"Baked vanilla cheesecake with a berry compote.",image:"images/36-new-york-cheesecake.webp"},
    {name:"Classic tiramisu",category:"desserts",price:10,description:"Coffee-soaked sponge, mascarpone and cocoa.",image:"images/37-classic-tiramisu.webp"},
    {name:"Crème brûlée",category:"desserts",price:9,description:"Vanilla custard beneath a crisp caramel top.",image:"images/38-cr-me-br-l-e.webp"},
    {name:"Lemon tart",category:"desserts",price:8,description:"Buttery pastry, bright lemon curd and fresh cream.",image:"images/39-lemon-tart.webp"},
    {name:"Berry panna cotta",category:"desserts",price:9,description:"Silky vanilla panna cotta with seasonal berries.",image:"images/40-berry-panna-cotta.webp"},
    {name:"Warm apple crumble",category:"desserts",price:9,description:"Baked apple, cinnamon crumble and vanilla ice cream.",image:"images/41-warm-apple-crumble.webp"},
    {name:"Pistachio gelato",category:"desserts",price:7,description:"Creamy pistachio gelato finished with roasted nuts.",image:"images/42-pistachio-gelato.webp"},
    {name:"Espresso brownie",category:"desserts",price:8,description:"Dark chocolate brownie with espresso and cocoa nibs.",image:"images/43-espresso-brownie.webp"},
    {name:"Seasonal fruit bowl",category:"desserts",price:7,description:"A fresh selection of seasonal cut fruits.",image:"images/44-seasonal-fruit-bowl.webp"},
    {name:"Fresh lime soda",category:"drinks",price:5,description:"Fresh lime, chilled soda and a hint of mint.",image:"images/45-fresh-lime-soda.webp"},
    {name:"Classic lemonade",category:"drinks",price:5,description:"House-made lemonade with freshly squeezed lemons.",image:"images/46-classic-lemonade.webp"},
    {name:"Iced latte",category:"drinks",price:6,description:"Double espresso poured over chilled milk and ice.",image:"images/47-iced-latte.webp"},
    {name:"Masala chai",category:"drinks",price:4,description:"Indian tea simmered with warming aromatic spices.",image:"images/48-masala-chai.webp"},
    {name:"Cold brew coffee",category:"drinks",price:6,description:"Slow-steeped coffee served chilled over ice.",image:"images/49-cold-brew-coffee.webp"},
    {name:"Berry cooler",category:"drinks",price:6,description:"Mixed berries, citrus and sparkling water.",image:"images/50-berry-cooler.webp"},
    {name:"Still mineral water",category:"drinks",price:3,description:"Chilled bottled still mineral water.",image:"images/51-still-mineral-water.webp"}
  ];

  const menuGrid = document.getElementById("menuGrid");
  if (menuGrid) {
    menuGrid.innerHTML = menuItems.map((item, index) => `
      <article class="dish-card" data-category="${item.category}" data-name="${item.name.toLowerCase()}">
        <div class="dish-image"><img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async" onerror="this.closest('.dish-image').classList.add('image-fallback'); this.remove();"></div>
        <div class="dish-info">
          <div class="dish-title-row"><h3>${item.name}</h3><span class="dish-price">$${item.price}</span></div>
          <p>${item.description}</p>
          <span class="dish-tag">${item.category === "mains" ? "MAIN COURSE" : item.category.toUpperCase()}</span>
        </div>
      </article>`).join("");
  }

  // 06. Menu category filtering and text search.
  const filterButtons = document.querySelectorAll(".filter-button");
  const menuCards = document.querySelectorAll(".dish-card");
  const menuSearch = document.getElementById("menuSearch");
  const noResults = document.getElementById("noResults");
  const menuCount = document.getElementById("menuCount");

  let activeCategory = "all";

  function filterMenu() {
    const searchTerm = menuSearch
      ? menuSearch.value.trim().toLowerCase()
      : "";

    let visibleCount = 0;

    menuCards.forEach((card) => {
      const category = card.dataset.category || "";
      const name = card.dataset.name || "";
      const description = card.textContent.toLowerCase();

      const matchesCategory =
        activeCategory === "all" || category === activeCategory;

      const matchesSearch =
        !searchTerm ||
        name.includes(searchTerm) ||
        description.includes(searchTerm);

      const shouldShow = matchesCategory && matchesSearch;

      card.hidden = !shouldShow;

      if (shouldShow) {
        visibleCount += 1;
      }
    });

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }
    if (menuCount) {
      menuCount.textContent = `Showing ${visibleCount} of ${menuItems.length} items`;
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter || "all";

      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      filterMenu();
    });

    button.setAttribute(
      "aria-pressed",
      String(button.classList.contains("active"))
    );
  });

  if (menuSearch) {
    menuSearch.addEventListener("input", filterMenu);
  }

  // 07. Simple testimonial carousel.
  // Replace these sample testimonials with real, approved reviews.
  const reviews = [
    {
      quote:
        "A beautiful evening from the first welcome to the last bite. Thoughtful food and a lovely atmosphere.",
      name: "Alex Morgan",
      detail: "Sample guest review"
    },
    {
      quote:
        "The menu felt considered and full of flavour. A relaxed place for a special evening.",
      name: "Jamie Taylor",
      detail: "Sample guest review"
    },
    {
      quote:
        "Warm service, lovely details and dishes that made the evening memorable.",
      name: "Riley Jordan",
      detail: "Sample guest review"
    }
  ];

  const reviewQuote = document.getElementById("reviewQuote");
  const reviewName = document.getElementById("reviewName");
  const reviewDetail = document.getElementById("reviewDetail");
  const reviewAvatar = document.getElementById("reviewAvatar");
  const reviewDots = document.querySelectorAll(".review-dot");
  const reviewPrev = document.getElementById("reviewPrev");
  const reviewNext = document.getElementById("reviewNext");

  let currentReview = 0;

  function showReview(index) {
    currentReview = (index + reviews.length) % reviews.length;
    const review = reviews[currentReview];

    if (reviewQuote) reviewQuote.textContent = `“${review.quote}”`;
    if (reviewName) reviewName.textContent = review.name;
    if (reviewDetail) reviewDetail.textContent = review.detail;
    if (reviewAvatar) reviewAvatar.textContent = review.name.charAt(0);

    reviewDots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === currentReview;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  if (reviewPrev) {
    reviewPrev.addEventListener("click", () => {
      showReview(currentReview - 1);
    });
  }

  if (reviewNext) {
    reviewNext.addEventListener("click", () => {
      showReview(currentReview + 1);
    });
  }

  reviewDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.review);

      if (Number.isInteger(index)) {
        showReview(index);
      }
    });
  });

  showReview(0);

  // 08. Reservation form validation.
  // IMPORTANT: This demo does not save bookings or send email.
  // Connect a secure booking backend before using it for real customers.
  const reservationForm = document.getElementById("reservationForm");
  const formMessage = document.getElementById("formMessage");
  const bookingDateInput = document.getElementById("bookingDate");
  const phoneInput = document.getElementById("guestPhone");
  const phoneCountry = document.getElementById("phoneCountry");

  if (bookingDateInput) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString().split("T")[0];
    bookingDateInput.min = localToday;
  }

  const fieldRules = [
    {
      input: "guestName",
      error: "guestNameError",
      validate: (value) => value.trim().length >= 2,
      message: "Please enter a name with at least 2 characters."
    },
    {
      input: "guestEmail",
      error: "guestEmailError",
      validate: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
      message: "Please enter a valid email address."
    },
    {
      input: "guestPhone",
      error: "guestPhoneError",
      validate: (value) => {
        const digits = value.replace(/\D/g, "");
        return value.trim() === "" || (digits.length >= 7 && digits.length <= 15);
      },
      message: "Enter a valid phone number (7–15 digits), or leave it blank."
    },
    {
      input: "bookingDate",
      error: "bookingDateError",
      validate: (value) => {
        if (!value) return false;

        const selectedDate = new Date(`${value}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return selectedDate >= today;
      },
      message: "Choose today or a future date."
    },
    {
      input: "bookingTime",
      error: "bookingTimeError",
      validate: (value) => value !== "",
      message: "Please choose a preferred time."
    },
    {
      input: "guestCount",
      error: "guestCountError",
      validate: (value) => value !== "",
      message: "Please select the number of guests."
    }
  ];

  function setFieldError(errorId, message) {
    const errorElement = document.getElementById(errorId);

    if (errorElement) {
      errorElement.textContent = message;
    }
  }

  function clearFormErrors() {
    fieldRules.forEach((rule) => {
      setFieldError(rule.error, "");
    });

    setFieldError("privacyConsentError", "");

    if (formMessage) {
      formMessage.textContent = "";
    }
  }

  if (reservationForm) {
    reservationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearFormErrors();

      let isValid = true;

      fieldRules.forEach((rule) => {
        const input = document.getElementById(rule.input);
        const value = input ? input.value : "";
        const valid = rule.validate(value);

        if (!valid) {
          isValid = false;
          setFieldError(rule.error, rule.message);
          if (input) input.setAttribute("aria-invalid", "true");
        } else if (input) {
          input.removeAttribute("aria-invalid");
        }
      });

      const consent = document.getElementById("privacyConsent");

      if (consent && !consent.checked) {
        isValid = false;
        setFieldError(
          "privacyConsentError",
          "Please agree before sending this request."
        );
      }

      if (!isValid) {
        if (formMessage) {
          formMessage.textContent =
            "Please check the highlighted fields and try again.";
        }

        const firstInvalid = reservationForm.querySelector(
          '[aria-invalid="true"]'
        );

        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const formData = new FormData(reservationForm);
      const guest = formData.get("guestName");
      const date = formData.get("bookingDate");
      const time = formData.get("bookingTime");
      const count = formData.get("guestCount");
      const localPhone = (formData.get("guestPhone") || "").trim();
      const dialCode = phoneCountry ? phoneCountry.value : "+91";
      const fullPhone = localPhone ? `${dialCode} ${localPhone}` : "not provided";

      if (formMessage) {
        formMessage.textContent =
          `Preview check passed for ${guest}: ${count} guest(s), ${date} at ${time}. Phone: ${fullPhone}. DEMO ONLY — nothing was sent, stored or booked. This is not a reservation confirmation.`;
        formMessage.classList.add("is-demo-warning");
      }
    });

    fieldRules.forEach((rule) => {
      const input = document.getElementById(rule.input);

      if (input) {
        input.addEventListener("input", () => {
          setFieldError(rule.error, "");
          input.removeAttribute("aria-invalid");
        });

        input.addEventListener("change", () => {
          setFieldError(rule.error, "");
          input.removeAttribute("aria-invalid");
        });
      }
    });
  }

  // 09. Set the current year automatically in the footer.
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // 10. Make external placeholder links obvious during development.
  // Replace href="#" social links with real URLs before publishing.
  const placeholderLinks = document.querySelectorAll(
    '.footer-column a[href="#"]'
  );

  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
});
