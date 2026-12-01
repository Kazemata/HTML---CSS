const controls = document.querySelector(".controls");

if (controls) {
  const tabs = [...controls.querySelectorAll("button[data-id]")]
    .filter((button) => document.getElementById(button.dataset.id));

  controls.setAttribute("role", "tablist");
  controls.setAttribute("aria-label", "Featured dishes");
  tabs.forEach((tab, index) => {
    const pane = document.getElementById(tab.dataset.id);
    if (!tab.id) tab.id = `featured-tab-${index + 1}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", pane.id);
    pane.setAttribute("role", "tabpanel");
    pane.setAttribute("aria-labelledby", tab.id);
    pane.tabIndex = 0;
  });

  const activateTab = (selectedTab, moveFocus = false) => {
    const selectedIndex = tabs.indexOf(selectedTab);
    if (selectedIndex < 0) return;

    tabs.forEach((tab, index) => {
      const isActive = index === selectedIndex;
      const pane = document.getElementById(tab.dataset.id);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      pane.classList.toggle("is-active", isActive);
      pane.setAttribute("aria-hidden", String(!isActive));
    });

    if (moveFocus) selectedTab.focus();
  };

  const initialTab = tabs.find((tab) => document.getElementById(tab.dataset.id).classList.contains("is-active")) || tabs[0];
  if (initialTab) activateTab(initialTab);

  controls.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const tab = event.target.closest('button[role="tab"]');
    if (tab) activateTab(tab);
  });

  controls.addEventListener("keydown", (event) => {
    const currentTab = event.target instanceof Element ? event.target.closest('button[role="tab"]') : null;
    const currentIndex = tabs.indexOf(currentTab);
    if (currentIndex < 0) return;

    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    activateTab(tabs[nextIndex], true);
  });
}

const drinkTabs = document.querySelector("#myTab");
if (drinkTabs) {
  drinkTabs.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const tab = event.target.closest("button[data-bs-target]");
    if (!tab) {
      return;
    }

    const pane = document.querySelector(tab.dataset.bsTarget);
    if (!pane) {
      return;
    }

    drinkTabs.querySelectorAll("button[data-bs-target]").forEach((button) => {
      const isActive = button === tab;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    drinkTabs.parentElement.querySelectorAll(".tab-pane").forEach((tabPane) => {
      const isActive = tabPane === pane;
      tabPane.classList.toggle("active", isActive);
      tabPane.classList.toggle("show", isActive);
    });
  });
}

const modal = document.getElementById("rmModal");
const openBtn = document.getElementById("rmOpenBtn");
const ctaOpenBtn = document.getElementById("ctaOpenBtn");
const closeBtn = document.getElementById("rmCloseBtn");
const spinBtn = document.getElementById("rmSpinBtn");
const bonusText = document.getElementById("rmBonusText");
const bookingForm = document.getElementById("rmBookingForm");
const successMsg = document.getElementById("rmSuccessMsg");
const successCloseBtn = document.getElementById("rmSuccessCloseBtn");

const bonuses = [
  "Десерт Тірамісу 🍰",
  "Бокал просекко 🥂",
  "Фірмовий лимонад 🍋",
  "Знижка 10% на чек 🏷️",
  "Кава на вибір ☕",
  "Бургер",
  "Рамен",
  "3 Банки Коли",
  "Молочний Коктель",
  "Мохито",
  "Картка Їжі"
];

if (modal && openBtn && closeBtn && spinBtn && bonusText && bookingForm && successMsg && successCloseBtn) {
  const resetBookingState = () => {
    bookingForm.reset();
    bookingForm.style.display = "flex";
    successMsg.style.display = "none";
    bonusText.innerText = "Натисніть кнопку поруч 🎁";
    spinBtn.disabled = false;
    spinBtn.innerText = "Вибити бонус";
  };

  const openBookingModal = () => {
    resetBookingState();
    modal.showModal();
  };

  openBtn.addEventListener("click", openBookingModal);
  if (ctaOpenBtn) {
    ctaOpenBtn.addEventListener("click", openBookingModal);
  }

  closeBtn.addEventListener("click", () => {
    modal.close();
    resetBookingState();
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
      resetBookingState();
    }
  });

  spinBtn.addEventListener("click", () => {
    spinBtn.disabled = true;
    spinBtn.innerText = "Крутимо...";

    setTimeout(() => {
      const randomBonus = bonuses[Math.floor(Math.random() * bonuses.length)];
      bonusText.innerText = randomBonus;
      spinBtn.innerText = "Отримано!";
    }, 600);
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    bookingForm.style.display = "none";
    successMsg.style.display = "block";
  });

  successCloseBtn.addEventListener("click", () => {
    modal.close();
    setTimeout(() => {
      resetBookingState();
    }, 300);
  });
}

const pageHeader = document.querySelector("body > header");
const pageMain = document.querySelector("main");

if (pageMain && !pageMain.id) {
  pageMain.id = "main-content";
}

const skipLink = document.createElement("a");
skipLink.className = "skip-link";
skipLink.href = "#main-content";
skipLink.textContent = "Перейти до основного вмісту";
if (pageMain) document.body.prepend(skipLink);

if (pageHeader) {
  const nav = pageHeader.querySelector(".div1, .main-nav");
  if (nav) {
    const currentUrl = new URL(window.location.href);
    const currentPath = (currentUrl.pathname.endsWith("/")
      ? `${currentUrl.pathname}index.html`
      : currentUrl.pathname
    ).toLowerCase();
    nav.querySelectorAll("a[href]").forEach((link) => {
      const targetUrl = new URL(link.href, currentUrl);
      const isCurrentPage = targetUrl.origin === currentUrl.origin
        && targetUrl.pathname.replace(/\/+$/, "").toLowerCase() === currentPath.replace(/\/+$/, "");
      link.classList.toggle("is-current", isCurrentPage);
      if (isCurrentPage) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const menuToggle = document.createElement("button");
    menuToggle.type = "button";
    menuToggle.className = "mobile-menu-toggle";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Відкрити меню");
    menuToggle.textContent = "☰";
    pageHeader.insertBefore(menuToggle, nav);
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Закрити меню" : "Відкрити меню");
      menuToggle.textContent = isOpen ? "×" : "☰";
    });
  }

  const languageToggle = document.createElement("button");
  languageToggle.type = "button";
  languageToggle.className = "language-toggle";
  languageToggle.textContent = "🇺🇸 EN";
  languageToggle.setAttribute("aria-label", "Switch language to English");
  const contrastToggle = document.createElement("button");
  contrastToggle.type = "button";
  contrastToggle.className = "contrast-toggle";
  contrastToggle.textContent = "◐";
  pageHeader.append(languageToggle, contrastToggle);

  const navEnglish = new Map([
    ["Головна", "Home"],
    ["Пропозиції", "Offers"],
    ["Наша Їжа", "Our Food"],
    ["Наші напої", "Our Drinks"],
    ["Про Нас", "About Us"],
    ["Карточки", "Gift Cards"],
    ["Десерти", "Desserts"],
    ["Трендові Вибори", "Trending"],
    ["✨ Забронювати стіл", "✨ Book a Table"],
    ["Залишити відгук", "Leave a Review"],
  ]);
  const interfaceEnglish = new Map([
    ["Бізнес-ланч", "Business Lunch"],
    ["Найкращі страви", "Best Meals"],
    ["Щасливі сім'ї", "Happy Families"],
    ["Чи можна запитати про страви та чи даєте ви рекомендації?", "Can we ask about the food and do you give recommendations?"],
    ["Гості можуть запитувати нас про їжу самостійно. Ми також можемо порадити найкращі страви нашого ресторану.", "Guests can ask us about our food. We can also recommend the best dishes in our restaurant."],
    ["Чи можна приносити власні напої?", "Can we bring our own drinks?"],
    ["Власні напої приносити не можна, і це не потрібно: у нас є великий вибір напоїв!", "You cannot bring your own drinks, and you do not need to because we offer plenty of drinks!"],
    ["Коли треба платити: на початку чи в кінці?", "Do we pay at the beginning or at the end?"],
    ["Ви можете оплатити замовлення, коли будете готові. Це не має великого значення.", "You can pay whenever you are ready. The time of payment is not important."],
    ["Одна з найулюбленіших страв", "One of the Favorite Dishes"],
    ["Перша страва", "First Dish"],
    ["Друга страва", "Second Dish"],
    ["Третя страва", "Third Dish"],
    ["Зігріваюча миска супу Том Ям із креветками.", "A warming bowl of Tom Yum soup with shrimp."],
    ["Яскрава та смачна улюблена позиція меню.", "A colorful sushi favorite from our menu."],
    ["Зігріваюча миска супу з пельменями.", "A warming bowl of soup with dumplings."],
    ["Чому обирають нас?", "Why Choose Us?"],
    ["Швидко та смачно 😋", "Fast and Tasty 😋"],
    ["У нашому ресторані ми готуємо швидко та смачно, тому приходьте у будь-який час.", "At our restaurant we cook quickly and deliciously, so come by anytime."],
    ["Особливі інгредієнти 🍌", "Special Ingredients 🍌"],
    ["Ми використовуємо особливі інгредієнти, щоб наша їжа була смачною.", "We use special ingredients to make our food delicious."],
    ["Швидка доставка 🚵", "Fast Delivery 🚵"],
    ["Ми намагаємося доставити вашу їжу якомога швидше.", "We try to deliver your food to you ASAP."],
    ["Великий вибір страв 🍇", "Great Meal Choice 🍇"],
    ["У ресторані є багато страв, які ви можете обрати та спробувати!", "There are many more meals in our restaurant for you to choose and try!"],
    ["Оплата 💵", "Payment 💵"],
    ["Ви можете оплатити рахунок після того, як поїсте.", "You pay at the end when you have finished eating."],
    ["Індивідуальний вибір 🪙", "À la Carte 🪙"],
    ["Ви можете взяти тарілку та самостійно вибрати їжу собі.", "You do not have to order a set meal. Take a plate and choose the food you want."],
    ["Новинки меню", "New Menu Items"],
    ["Популярні позиції", "Popular Items"],
    ["Замовити", "Order"],
    ["Бронювання Столика", "Table Reservation"],
    ["Приходимо в ресторан", "Visit the Restaurant"],
    ["Замовляєм Їжу та напої", "Order Food and Drinks"],
    ["Платимо Чек", "Pay the Bill"],
    ["One of the favorite ones", "One of the Favorite Dishes"],
    ["First food", "First Dish"],
    ["Second food", "Second Dish"],
    ["Third food", "Third Dish"],
    ["1", "1"],
    ["2", "2"],
    ["3", "3"],
    ["A warming bowl of Tom Yum soup with shrimp.", "A warming bowl of Tom Yum soup with shrimp."],
    ["A colorful sushi favorite from our menu.", "A colorful sushi favorite from our menu."],
    ["A warming bowl of soup with dumplings.", "A warming bowl of soup with dumplings."],
    ["Why do we get picked?", "Why Choose Us?"],
    ["Fast and Tasty😋", "Fast and Tasty 😋"],
    ["In this restraunt we cook fast and tasty so come in anytime", "At our restaurant we cook quickly and deliciously, so come by anytime."],
    ["Special Ingreadient Use🍌", "Special Ingredients 🍌"],
    ["We use special ingreadients to make our food delicious", "We use special ingredients to make our food delicious."],
    ["We do deliveries fast🚵", "Fast Delivery 🚵"],
    ["We try to deliever our food to you ASAP", "We try to deliver your food to you ASAP."],
    ["Meals🍇", "Great Meal Choice 🍇"],
    ["There are more meals in the restraunt that you can choose and try!", "There are many more meals in our restaurant for you to choose and try!"],
    ["Payment💵", "Payment 💵"],
    ["You pay at the end when your done eating", "You pay at the end when you have finished eating."],
    ["Exclusive🪙", "À la Carte 🪙"],
    ["You dont have to order the meals that you see on the menu you can just get a plate then you pick food for yourself", "You do not have to order a set meal. Take a plate and choose the food you want."],
    ["Can we ask about your food and do you give recomendations?", "Can we ask about the food and do you give recommendations?"],
    ["People can ask us about our food on their own we can also give you recomendations for the best food we have in our restraunt.", "Guests can ask us about our food, and we can recommend the best dishes in our restaurant."],
    ["Can we bring our own drinks?", "Can we bring our own drinks?"],
    ["You can't bring your own drinks and you don't need to because we have a lot to offer!", "You cannot bring your own drinks because we offer plenty of choices!"],
    ["Do we pay at the end or at the beggining", "Do we pay at the beginning or at the end?"],
    ["You pay whenever you're ready to pay for us it doesnt matter when you pay?", "You can pay whenever you are ready. It does not matter when you pay."],
    ["Адреса 211 Maple CT Alburtis PA 18011", "Address: 211 Maple CT Alburtis PA 18011"],
    ["Сезонні пропозиції", "Seasonal Specials"],
    ["Спробуйте улюблені страви та напої цього тижня.", "Try this week's featured food and drinks."],
    ["Рамен тижня", "Ramen of the Week"],
    ["Том Ям тижня", "Tom Yum of the Week"],
    ["Пікантний бульйон із креветками та овочами.", "Spicy broth with shrimp and vegetables."],
    ["Зігріваючий бульйон, локшина та улюблені додатки.", "Comforting broth, noodles, and your favorite toppings."],
    ["Переглянути меню", "View Menu"],
    ["Полуничний коктейль", "Strawberry Milkshake"],
    ["Солодкий сезонний напій для гарного настрою.", "A sweet seasonal drink to brighten your day."],
    ["Переглянути напої", "View Drinks"],
    ["Галерея страв", "Food Gallery"],
    ["Відгуки гостей", "Guest Reviews"],
    ["Поділіться враженнями — відгук збережеться у цьому браузері.", "Share your experience — reviews are saved in this browser."],
    ["Ваше ім'я", "Your name"],
    ["Оцінка", "Rating"],
    ["Відгук", "Review"],
    ["Залишити відгук", "Leave a Review"],
    ["Пошук у меню", "Search the menu"],
    ["Наприклад, рамен або коктейль", "Try ramen or milkshake"],
    ["Замовлення (", "Order ("],
    ["Додати до замовлення", "Add to Order"],
    ["Склад: ", "Contains: "],
    ["Містить морепродукти/рибу", "Contains seafood/fish"],
    ["Містить м'ясо", "Contains meat"],
    ["Містить овочі", "Contains vegetables"],
    ["Можливі алергени: ", "Possible allergens: "],
    ["Алергени: уточніть у персоналу.", "Allergens: please ask our staff."],
    ["Перевірте склад у персоналу перед замовленням.", "Please confirm ingredients with staff before ordering."],
    ["Ваше замовлення", "Your Order"],
    ["Поки що нічого не додано.", "Your order is empty."],
    ["Очистити замовлення", "Clear Order"],
    ["Номер телефону", "Phone number"],
    ["Дата візиту", "Visit date"],
    ["Зателефонуйте, щоб дізнатися години роботи.", "Call us to check today's hours."],
    ["Дякуємо! Відгук збережено лише у цьому браузері.", "Thanks! Your review is saved only in this browser."],
    ["Запит підготовлено. Зателефонуйте нам, щоб підтвердити бронювання.", "Request prepared. Please call us to confirm your reservation."],
    ["Зателефонувати нам", "Call us"],
    ["Як дістатися", "Get directions"],
    ["Зателефонуйте, щоб оформити замовлення.", "Call us to place your order."],
    ["☆ Улюблені", "☆ Favorites"],
    ["Фільтр за складом", "Filter by ingredients"],
    ["Фільтр за словами в описах; уточніть склад у персоналу.", "Filters by words in descriptions; confirm ingredients with staff."],
    ["Усі позиції", "All items"],
    ["Є м'ясо", "Contains meat"],
    ["Є риба або морепродукти", "Contains fish or seafood"],
    ["Є овочі", "Contains vegetables"],
    ["Друк меню", "Print menu"],
    ["Спосіб отримання", "Order type"],
    ["Самовивіз", "Pickup"],
    ["Доставка", "Delivery"],
    ["Адреса доставки", "Delivery address"],
    ["Побажання до замовлення", "Order notes"],
    ["Скопіювати замовлення", "Copy order"],
    ["Копія замовлення", "Order summary"],
    ["Наприклад, без цибулі", "For example, no onions"],
    ["Копіювання недоступне — виділіть текст замовлення та скопіюйте його.", "Copy unavailable — select and copy the order text."],
    ["Замовлення скопійовано.", "Order copied."],
    ["Рекомендація дня", "Today's pick"],
    ["Допоможіть обрати", "Help me choose"],
    ["Що вам до вподоби?", "What are you in the mood for?"],
    ["Тепла страва", "A warm meal"],
    ["Щось солодке", "Something sweet"],
    ["Напій", "A drink"],
    ["Підібрати", "Get a suggestion"],
    ["Бонусна картка (демо)", "Loyalty card (demo)"],
    ["Ваші візити на цьому пристрої", "Your visits on this device"],
    ["Додати візит", "Add a visit"],
    ["Скинути демо", "Reset demo"],
    ["Кількість збережених візитів зберігається лише в цьому браузері.", "Visit stamps are saved only in this browser."],
    ["Контрастний режим", "High-contrast mode"],
    ["Перемкнути контрастний режим", "Toggle high-contrast mode"],
    ["Перейти до основного вмісту", "Skip to main content"],
    ["Поширені запитання", "Frequently asked questions"],
    ["Чи підтверджується бронювання автоматично?", "Is a reservation confirmed automatically?"],
    ["Надішліть запит на бронювання, а потім зателефонуйте, щоб підтвердити його.", "Submit a reservation request, then call to confirm it."],
    ["Чи можна замовити їжу на сайті?", "Can I order food on the website?"],
    ["Кошик допомагає підготувати список страв. Зателефонуйте ресторану, щоб підтвердити замовлення.", "The cart prepares an order list. Call the restaurant to confirm your order."],
    ["Де можна побачити ціни?", "Where can I see prices?"],
    ["Ціни вказані на картках у розділах їжі, напоїв і десертів.", "Prices are displayed on the cards in the food, drinks, and desserts sections."],
    ["Чи можна покладатися на позначки алергенів?", "Can I rely on the allergen labels?"],
    ["Ні. Уточніть інгредієнти та можливі алергени у персоналу перед замовленням.", "No. Confirm ingredients and possible allergens with staff before ordering."],
    ["Рамен", "Ramen"],
    ["Кола", "Cola"],
    ["Фірмовий лимонад", "House lemonade"],
  ]);
  const translatedNodes = new WeakMap();
  const navLinks = [...pageHeader.querySelectorAll(".href1")];
  const originalNavLabels = navLinks.map((link) => link.textContent.trim());
  const bookingLabel = openBtn?.textContent.trim() || "";
  let language = localStorage.getItem("baobao-language") === "en" ? "en" : "uk";

  const renderLanguage = () => {
    navLinks.forEach((link, index) => {
      const ukLabel = originalNavLabels[index];
      link.textContent = language === "en" ? (navEnglish.get(ukLabel) || ukLabel) : ukLabel;
    });
    if (openBtn && bookingLabel) {
      openBtn.textContent = language === "en" ? (navEnglish.get(bookingLabel) || "✨ Book a Table") : bookingLabel;
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = walker.nextNode())) {
      const parent = textNode.parentElement;
      if (!parent || parent.closest(".href1, #rmOpenBtn, .language-toggle, .mobile-menu-toggle, script, style")) continue;
      if (!translatedNodes.has(textNode)) translatedNodes.set(textNode, textNode.nodeValue);
      const originalText = translatedNodes.get(textNode);
      const key = originalText.trim();
      const replacement = language === "en" ? interfaceEnglish.get(key) : key;
      if (replacement) {
        const leading = originalText.match(/^\s*/)[0];
        const trailing = originalText.match(/\s*$/)[0];
        textNode.nodeValue = `${leading}${replacement}${trailing}`;
      } else if (language === "uk") {
        textNode.nodeValue = originalText;
      }
    }
    const searchInput = document.getElementById("menuSearch");
    if (searchInput) searchInput.placeholder = language === "en" ? "Try ramen or milkshake" : "Наприклад, рамен або коктейль";
    const orderNotesInput = document.getElementById("orderNotes");
    if (orderNotesInput) orderNotesInput.placeholder = language === "en" ? "For example, no onions" : "Наприклад, без цибулі";
    const deliveryAddressInput = document.getElementById("deliveryAddress");
    if (deliveryAddressInput) deliveryAddressInput.placeholder = language === "en" ? "Delivery address" : "Адреса доставки";
    languageToggle.textContent = language === "en" ? "🇺🇦 УКР" : "🇺🇸 EN";
    languageToggle.setAttribute("aria-label", language === "en" ? "Перемкнути мову на українську" : "Switch language to English");
    contrastToggle.setAttribute("aria-label", language === "en" ? "Toggle high-contrast mode" : "Перемкнути контрастний режим");
    document.documentElement.lang = language;
    window.refreshBaobaoOrderSummary?.();
    window.refreshBaobaoMenuFilters?.();
    window.refreshBaobaoQuizResult?.();
    window.refreshBaobaoDailyPickLanguage?.();
  };
  window.renderBaobaoLanguage = renderLanguage;

  languageToggle.addEventListener("click", () => {
    language = language === "uk" ? "en" : "uk";
    localStorage.setItem("baobao-language", language);
    renderLanguage();
  });
  document.body.classList.toggle("high-contrast-mode", localStorage.getItem("baobao-high-contrast") === "true");
  contrastToggle.setAttribute("aria-pressed", String(document.body.classList.contains("high-contrast-mode")));
  contrastToggle.addEventListener("click", () => {
    const enabled = document.body.classList.toggle("high-contrast-mode");
    localStorage.setItem("baobao-high-contrast", String(enabled));
    contrastToggle.setAttribute("aria-pressed", String(enabled));
  });
  renderLanguage();
}

if (pageMain) {
  const productCards = [...pageMain.querySelectorAll(".drink_card, main > .div3")]
    .filter((card) => card.querySelector(".simka"));

  if (productCards.length) {
    const tools = document.createElement("section");
    tools.className = "menu-tools";
    tools.innerHTML = `
      <label for="menuSearch">Пошук у меню</label>
      <input id="menuSearch" type="search" placeholder="Наприклад, рамен або коктейль">
      <label class="ingredient-filter-label" for="ingredientFilter">Фільтр за складом</label>
      <select id="ingredientFilter">
        <option value="all">Усі позиції</option>
        <option value="meat">Є м'ясо</option>
        <option value="seafood">Є риба або морепродукти</option>
        <option value="vegetables">Є овочі</option>
      </select>
      <small class="ingredient-filter-note">Фільтр за словами в описах; уточніть склад у персоналу.</small>
      <p class="menu-result-count" role="status" aria-live="polite"></p>
      <button type="button" class="clear-menu-filters" hidden>Скинути фільтри</button>
      <button type="button" class="favorite-filter" aria-pressed="false">☆ Улюблені (<span id="favoriteCount">0</span>)</button>
      <button type="button" class="cart-toggle" aria-expanded="false">Замовлення (<span id="cartCount">0</span>)</button>
      <button type="button" class="print-menu">Друк меню</button>
    `;
    pageMain.prepend(tools);

    const search = tools.querySelector("#menuSearch");
    const ingredientFilter = tools.querySelector("#ingredientFilter");
    const favoriteFilter = tools.querySelector(".favorite-filter");
    const favoriteCount = tools.querySelector("#favoriteCount");
    const resultCount = tools.querySelector(".menu-result-count");
    const clearFiltersButton = tools.querySelector(".clear-menu-filters");
    let favorites = JSON.parse(localStorage.getItem("baobao-favorites") || "[]");
    if (!Array.isArray(favorites)) favorites = [];

    const renderFavorites = () => {
      favoriteCount.textContent = String(favorites.length);
      productCards.forEach((card) => {
        const title = card.querySelector(".simka")?.textContent.trim() || "";
        const isFavorite = favorites.includes(title);
        const button = card.querySelector(".favorite-toggle");
        button.textContent = isFavorite ? "★" : "☆";
        button.setAttribute("aria-pressed", String(isFavorite));
        button.setAttribute(
          "aria-label",
          isFavorite
            ? (document.documentElement.lang === "en" ? `Remove ${title} from favorites` : `Видалити ${title} з улюбленого`)
            : (document.documentElement.lang === "en" ? `Save ${title} as favorite` : `Додати ${title} до улюбленого`)
        );
      });
    };

    productCards.forEach((card, index) => {
      const title = card.querySelector(".simka")?.textContent.trim() || `Позиція ${index + 1}`;
      const cardText = card.textContent.toLocaleLowerCase();
      const tags = [];
      const ingredientGroups = [];
      if (/кревет|риба|лосос|морепродукт/.test(cardText)) {
        tags.push("Містить морепродукти/рибу");
        ingredientGroups.push("seafood");
      }
      if (/курк|м'яс|ялович|свин|бекон|бургер/.test(cardText)) {
        tags.push("Містить м'ясо");
        ingredientGroups.push("meat");
      }
      if (/овоч/.test(cardText)) {
        tags.push("Містить овочі");
        ingredientGroups.push("vegetables");
      }
      const allergens = [];
      if (/паста|локшин|булоч|хліб|борошн/.test(cardText)) allergens.push("глютен");
      if (/молок|вершк|сир/.test(cardText)) allergens.push("молочні продукти");
      if (/яйц/.test(cardText)) allergens.push("яйця");
      if (/соєв/.test(cardText)) allergens.push("соя");

      const badges = document.createElement("p");
      badges.className = "dietary-note";
      badges.textContent = `${tags.length ? `Склад: ${tags.join(", ")}. ` : ""}${allergens.length ? `Можливі алергени: ${allergens.join(", ")}.` : "Алергени: уточніть у персоналу."} Перевірте склад у персоналу перед замовленням.`;
      card.append(badges);

      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.className = "add-to-order";
      addButton.textContent = "Додати до замовлення";
      addButton.dataset.itemName = title;
      card.append(addButton);
      const favoriteButton = document.createElement("button");
      favoriteButton.type = "button";
      favoriteButton.className = "favorite-toggle";
      favoriteButton.dataset.itemName = title;
      card.append(favoriteButton);
      card.dataset.ingredientGroups = ingredientGroups.join(" ");
      card.dataset.searchText = `${title} ${cardText} ${badges.textContent}`.toLocaleLowerCase();
    });

    const applyMenuFilters = () => {
      const query = search.value.trim().toLocaleLowerCase();
      const selectedIngredient = ingredientFilter.value;
      const favoritesOnly = favoriteFilter.getAttribute("aria-pressed") === "true";
      let visibleCount = 0;
      productCards.forEach((card) => {
        const title = card.querySelector(".simka")?.textContent.trim() || "";
        const matchesSearch = card.dataset.searchText.includes(query);
        const matchesFavorites = !favoritesOnly || favorites.includes(title);
        const matchesIngredient = selectedIngredient === "all" ||
          card.dataset.ingredientGroups.split(" ").includes(selectedIngredient);
        const isVisible = matchesSearch && matchesFavorites && matchesIngredient;
        card.classList.toggle("menu-product-hidden", !isVisible);
        if (isVisible) visibleCount += 1;
      });
      const english = document.documentElement.lang === "en";
      resultCount.textContent = visibleCount
        ? (english ? `${visibleCount} ${visibleCount === 1 ? "item" : "items"} found` : `Знайдено позицій: ${visibleCount}`)
        : (english ? "No items found. Try changing your search or filters." : "Нічого не знайдено. Змініть пошук або фільтри.");
      clearFiltersButton.textContent = english ? "Clear filters" : "Скинути фільтри";
      clearFiltersButton.hidden = !query && selectedIngredient === "all" && !favoritesOnly;
    };

    search.addEventListener("input", applyMenuFilters);
    ingredientFilter.addEventListener("change", applyMenuFilters);
    clearFiltersButton.addEventListener("click", () => {
      search.value = "";
      ingredientFilter.value = "all";
      favoriteFilter.setAttribute("aria-pressed", "false");
      applyMenuFilters();
      search.focus();
    });
    favoriteFilter.addEventListener("click", () => {
      const isPressed = favoriteFilter.getAttribute("aria-pressed") === "true";
      favoriteFilter.setAttribute("aria-pressed", String(!isPressed));
      applyMenuFilters();
    });
    renderFavorites();
    window.refreshBaobaoMenuFilters = applyMenuFilters;
    applyMenuFilters();
    favoriteFilter.querySelector("#favoriteCount").textContent = String(favorites.length);
    tools.querySelector(".print-menu").addEventListener("click", () => window.print());
    window.addEventListener("storage", (event) => {
      if (event.key !== "baobao-favorites") return;
      favorites = event.newValue ? JSON.parse(event.newValue) : [];
      if (!Array.isArray(favorites)) favorites = [];
      renderFavorites();
      applyMenuFilters();
    });

    const cartPanel = document.createElement("aside");
    cartPanel.className = "order-panel";
    cartPanel.hidden = true;
    cartPanel.setAttribute("aria-label", "Ваше замовлення");
    cartPanel.innerHTML = `<div class="order-panel__heading"><strong>Ваше замовлення</strong><button type="button" class="order-panel__close" aria-label="Закрити">×</button></div><ul class="order-list"></ul><p class="order-empty">Поки що нічого не додано.</p><div class="order-options"><label for="orderType">Спосіб отримання</label><select id="orderType"><option value="pickup">Самовивіз</option><option value="delivery">Доставка</option></select><label class="delivery-address-label" for="deliveryAddress" hidden>Адреса доставки</label><input id="deliveryAddress" type="text" autocomplete="street-address" placeholder="Адреса доставки" hidden><label for="orderNotes">Побажання до замовлення</label><textarea id="orderNotes" rows="2" placeholder="Наприклад, без цибулі"></textarea></div><p class="order-checkout-note">Зателефонуйте, щоб оформити замовлення.</p><a class="order-call-link" href="tel:9295128033">Зателефонувати нам</a><label class="order-summary-label" for="orderSummaryText">Копія замовлення</label><textarea id="orderSummaryText" rows="5" readonly></textarea><button type="button" class="order-copy">Скопіювати замовлення</button><p class="order-copy-notice" role="status" aria-live="polite"></p><button type="button" class="order-clear">Очистити замовлення</button>`;
    document.body.append(cartPanel);

    const cartToggle = tools.querySelector(".cart-toggle");
    const cartCount = tools.querySelector("#cartCount");
    const orderList = cartPanel.querySelector(".order-list");
    const emptyMessage = cartPanel.querySelector(".order-empty");
    const orderType = cartPanel.querySelector("#orderType");
    const deliveryAddress = cartPanel.querySelector("#deliveryAddress");
    const deliveryAddressLabel = cartPanel.querySelector(".delivery-address-label");
    const orderNotes = cartPanel.querySelector("#orderNotes");
    const orderSummaryText = cartPanel.querySelector("#orderSummaryText");
    const orderCopyNotice = cartPanel.querySelector(".order-copy-notice");
    let cart = JSON.parse(localStorage.getItem("baobao-cart") || "{}");

    const renderOrderSummary = () => {
      const english = document.documentElement.lang === "en";
      const delivery = orderType.value === "delivery";
      const lines = [
        english ? "BAO BAO — Order" : "BAO BAO — замовлення",
        ...Object.entries(cart).map(([name, quantity]) => `${name} × ${quantity}`),
        `${english ? "Order type" : "Спосіб отримання"}: ${delivery ? (english ? "Delivery" : "Доставка") : (english ? "Pickup" : "Самовивіз")}`,
      ];
      if (delivery && deliveryAddress.value.trim()) {
        lines.push(`${english ? "Address" : "Адреса"}: ${deliveryAddress.value.trim()}`);
      }
      if (orderNotes.value.trim()) {
        lines.push(`${english ? "Notes" : "Побажання"}: ${orderNotes.value.trim()}`);
      }
      lines.push(english ? "Call us to confirm your order." : "Зателефонуйте, щоб підтвердити замовлення.");
      orderSummaryText.value = lines.join("\n");
    };
    window.refreshBaobaoOrderSummary = renderOrderSummary;

    const renderCart = () => {
      orderList.replaceChildren();
      const items = Object.entries(cart);
      let total = 0;
      items.forEach(([name, quantity]) => {
        total += quantity;
        const row = document.createElement("li");
        row.textContent = `${name} × ${quantity}`;
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "−";
        removeButton.setAttribute("aria-label", `Зменшити кількість: ${name}`);
        removeButton.addEventListener("click", () => {
          cart[name] -= 1;
          if (cart[name] <= 0) delete cart[name];
          localStorage.setItem("baobao-cart", JSON.stringify(cart));
          renderCart();
        });
        row.append(removeButton);
        orderList.append(row);
      });
      cartCount.textContent = String(total);
      emptyMessage.hidden = items.length > 0;
      cartPanel.classList.toggle("has-items", items.length > 0);
      renderOrderSummary();
    };

    const updateDeliveryFields = () => {
      const delivery = orderType.value === "delivery";
      deliveryAddress.hidden = !delivery;
      deliveryAddress.required = delivery;
      deliveryAddressLabel.hidden = !delivery;
      renderOrderSummary();
    };

    orderType.addEventListener("change", updateDeliveryFields);
    deliveryAddress.addEventListener("input", renderOrderSummary);
    orderNotes.addEventListener("input", renderOrderSummary);
    updateDeliveryFields();

    cartPanel.querySelector(".order-copy").addEventListener("click", async () => {
      try {
        if (!navigator.clipboard?.writeText) {
          throw new Error("Clipboard API unavailable");
        }
        await navigator.clipboard.writeText(orderSummaryText.value);
        orderCopyNotice.textContent = "Замовлення скопійовано.";
      } catch {
        orderSummaryText.focus();
        orderSummaryText.select();
        orderCopyNotice.textContent = "Копіювання недоступне — виділіть текст замовлення та скопіюйте його.";
      }
    });

    pageMain.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const favoriteButton = event.target.closest(".favorite-toggle");
      if (favoriteButton) {
        const name = favoriteButton.dataset.itemName;
        favorites = favorites.includes(name)
          ? favorites.filter((favorite) => favorite !== name)
          : [...favorites, name];
        localStorage.setItem("baobao-favorites", JSON.stringify(favorites));
        renderFavorites();
        applyMenuFilters();
        return;
      }
      const addButton = event.target.closest(".add-to-order");
      if (!addButton) return;
      const name = addButton.dataset.itemName;
      cart[name] = (cart[name] || 0) + 1;
      localStorage.setItem("baobao-cart", JSON.stringify(cart));
      renderCart();
      cartPanel.hidden = false;
      cartToggle.setAttribute("aria-expanded", "true");
    });

    cartToggle.addEventListener("click", () => {
      cartPanel.hidden = !cartPanel.hidden;
      cartToggle.setAttribute("aria-expanded", String(!cartPanel.hidden));
    });
    cartPanel.querySelector(".order-panel__close").addEventListener("click", () => {
      cartPanel.hidden = true;
      cartToggle.setAttribute("aria-expanded", "false");
    });
    cartPanel.querySelector(".order-clear").addEventListener("click", () => {
      cart = {};
      orderType.value = "pickup";
      deliveryAddress.value = "";
      orderNotes.value = "";
      updateDeliveryFields();
      localStorage.setItem("baobao-cart", JSON.stringify(cart));
      renderCart();
    });
    renderCart();
  }
}

document.querySelectorAll(".rm-form").forEach((form) => {
  const row = form.querySelector(".rm-form__row");
  if (!row || form.querySelector("#rmDate")) return;
  const dateGroup = document.createElement("div");
  dateGroup.className = "rm-form__group";
  dateGroup.innerHTML = '<label for="rmDate">Дата візиту</label><input type="date" id="rmDate" name="date" required>';
  const today = new Date();
  dateGroup.querySelector("input").min = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
  form.insertBefore(dateGroup, row);

  const phoneGroup = document.createElement("div");
  phoneGroup.className = "rm-form__group";
  phoneGroup.innerHTML = '<label for="rmPhone">Номер телефону</label><input type="tel" id="rmPhone" name="phone" autocomplete="tel" placeholder="+1 555 123 4567" pattern="\\+?[0-9 ]{7,18}" required>';
  form.insertBefore(phoneGroup, row);
});

document.querySelectorAll(".rm-success-msg p").forEach((message) => {
  message.textContent = "Запит підготовлено. Зателефонуйте нам, щоб підтвердити бронювання.";
});

document.querySelectorAll("footer .div9").forEach((footerInfo) => {
  const hours = document.createElement("p");
  hours.className = "p1 opening-hours";
  hours.textContent = "Зателефонуйте, щоб дізнатися години роботи.";
  const actions = document.createElement("div");
  actions.className = "footer-actions";
  actions.innerHTML = `
    <a href="tel:9295128033">Зателефонувати нам</a>
    <a href="https://www.google.com/maps/search/?api=1&query=211%20Maple%20CT%2C%20Alburtis%2C%20PA%2018011" target="_blank" rel="noopener noreferrer">Як дістатися</a>
  `;
  footerInfo.append(hours, actions);
});

document.querySelectorAll(".gallery-image").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    if (!image) return;
    const lightbox = document.createElement("dialog");
    lightbox.className = "gallery-lightbox";
    lightbox.innerHTML = `<button type="button" aria-label="Закрити">×</button><img alt="">`;
    lightbox.querySelector("img").src = image.src;
    lightbox.querySelector("img").alt = image.alt;
    document.body.append(lightbox);
    lightbox.showModal();
    lightbox.querySelector("button").addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", () => lightbox.remove(), { once: true });
  });
});

const reviewForm = document.getElementById("reviewForm");
if (reviewForm) {
  const reviewList = document.getElementById("reviewList");
  const reviewNotice = document.getElementById("reviewNotice");
  let reviews = JSON.parse(localStorage.getItem("baobao-reviews") || "[]");
  let reviewTextCorrected = false;
  reviews = reviews.map((review) => {
    if (review.text !== "непоаний бургер!") return review;
    reviewTextCorrected = true;
    return { ...review, text: "Непоганий бургер!" };
  });
  if (reviewTextCorrected) {
    localStorage.setItem("baobao-reviews", JSON.stringify(reviews));
  }

  const renderReviews = () => {
    reviewList.replaceChildren();
    reviews.forEach((review) => {
      const card = document.createElement("article");
      card.className = "review-card";
      const heading = document.createElement("h3");
      heading.textContent = `${review.name} · ${"★".repeat(review.rating)}`;
      const text = document.createElement("p");
      text.textContent = review.text;
      card.append(heading, text);
      reviewList.append(card);
    });
  };

  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(reviewForm);
    reviews.unshift({
      name: String(data.get("name")).trim(),
      rating: Number(data.get("rating")),
      text: String(data.get("review")).trim(),
    });
    reviews = reviews.slice(0, 20);
    localStorage.setItem("baobao-reviews", JSON.stringify(reviews));
    renderReviews();
    reviewForm.reset();
    reviewNotice.textContent = "Дякуємо! Відгук збережено лише у цьому браузері.";
  });
  renderReviews();
}

const dailyPick = document.getElementById("dailyPick");
if (dailyPick) {
  const dailyPicks = [
    { title: "Том Ям тижня", image: "assets/images/bulon.png", alt: "Том Ям із креветками", altEn: "Tom Yum soup with shrimp", href: "our_food.html", link: "Переглянути меню" },
    { title: "Полуничний коктейль", image: "assets/images/Strawberry-Milkshake.jpg", alt: "Полуничний молочний коктейль", href: "our_drinks.html", link: "Переглянути напої" },
  ];
  const pick = dailyPicks[new Date().getDay() % dailyPicks.length];
  const image = document.createElement("img");
  image.src = pick.image;
  image.alt = pick.alt;
  image.loading = "lazy";
  window.refreshBaobaoDailyPickLanguage = () => {
    image.alt = document.documentElement.lang === "en" ? (pick.altEn || pick.alt) : pick.alt;
  };
  const title = document.createElement("h3");
  title.textContent = pick.title;
  const link = document.createElement("a");
  link.href = pick.href;
  link.textContent = pick.link;
  dailyPick.append(image, title, link);
}

const quizForm = document.getElementById("recommendationQuiz");
if (quizForm) {
  const quizResult = document.getElementById("quizResult");
  let selectedRecommendation = null;
  const recommendations = {
    warm: { title: "Том Ям суп з креветками", titleEn: "Tom Yum soup with shrimp", image: "assets/images/bulon.png", alt: "Том Ям із креветками", altEn: "Tom Yum soup with shrimp", href: "our_food.html" },
    sweet: { title: "Полуничний коктейль", titleEn: "Strawberry milkshake", image: "assets/images/Strawberry-Milkshake.jpg", alt: "Полуничний молочний коктейль", altEn: "Strawberry milkshake", href: "our_drinks.html" },
    drink: { title: "Кола", titleEn: "Cola", image: "assets/images/coke.avif", alt: "Кола", altEn: "Cola", href: "our_drinks.html" },
  };
  const renderQuizResult = () => {
    if (!selectedRecommendation) return;
    const english = document.documentElement.lang === "en";
    const link = document.createElement("a");
    link.className = "recommendation-result";
    link.href = selectedRecommendation.href;
    const image = document.createElement("img");
    image.src = selectedRecommendation.image;
    image.alt = english ? selectedRecommendation.altEn : selectedRecommendation.alt;
    image.loading = "lazy";
    const text = document.createElement("span");
    text.textContent = english
      ? `Try ${selectedRecommendation.titleEn}`
      : `Спробуйте: ${selectedRecommendation.title}`;
    link.append(image, text);
    quizResult.replaceChildren(link);
  };
  window.refreshBaobaoQuizResult = renderQuizResult;
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const preference = new FormData(quizForm).get("preference");
    selectedRecommendation = recommendations[preference] || null;
    renderQuizResult();
  });
}

const loyaltyStamps = document.getElementById("loyaltyStamps");
if (loyaltyStamps) {
  const countElement = document.getElementById("loyaltyCount");
  const addStampButton = document.querySelector(".loyalty-add");
  const resetStampsButton = document.querySelector(".loyalty-reset");
  const stampLimit = 10;
  const storedCount = Number(localStorage.getItem("baobao-demo-stamps") || 0);
  let stampCount = Number.isFinite(storedCount) ? Math.min(stampLimit, Math.max(0, Math.floor(storedCount))) : 0;

  const renderStamps = () => {
    countElement.textContent = String(stampCount);
    loyaltyStamps.replaceChildren();
    for (let index = 0; index < stampLimit; index += 1) {
      const stamp = document.createElement("span");
      stamp.className = index < stampCount ? "loyalty-stamp is-earned" : "loyalty-stamp";
      stamp.textContent = index < stampCount ? "★" : "☆";
      loyaltyStamps.append(stamp);
    }
  };

  addStampButton.addEventListener("click", () => {
    if (stampCount < stampLimit) stampCount += 1;
    localStorage.setItem("baobao-demo-stamps", String(stampCount));
    renderStamps();
  });
  resetStampsButton.addEventListener("click", () => {
    stampCount = 0;
    localStorage.removeItem("baobao-demo-stamps");
    renderStamps();
  });
  renderStamps();
}

window.renderBaobaoLanguage?.();

const scrollProgress = document.createElement("div");
scrollProgress.className = "scroll-progress";
scrollProgress.setAttribute("aria-hidden", "true");

const backToTopButton = document.createElement("button");
backToTopButton.type = "button";
backToTopButton.className = "back-to-top";
backToTopButton.textContent = "↑";
backToTopButton.setAttribute("aria-label", "На початок сторінки / Back to top");
backToTopButton.addEventListener("click", () => {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  window.scrollTo({ top: 0, behavior });
});

document.body.append(scrollProgress, backToTopButton);

const updateScrollControls = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? Math.max(0, Math.min(window.scrollY / scrollableHeight, 1)) : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
  backToTopButton.classList.toggle("is-visible", window.scrollY > 400);
};

window.addEventListener("scroll", updateScrollControls, { passive: true });
window.addEventListener("resize", updateScrollControls);
updateScrollControls();
