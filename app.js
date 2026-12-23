import { scoreOrder as calculateOrderScore } from "./simulator/order-engine.js";
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  const categories = [
    { id: "make-combo", label: "Make Combo", action: "combo", tone: "red" },
    { id: "breakfast", label: "Breakfast", tone: "dark" },
    { id: "lunch-dinner", label: "Lunch & Dinner", tone: "cream" },
    { id: "spacer", label: "", disabled: true },
    { id: "side-other", label: "Side & Other", tone: "dark" },
    { id: "regional", label: "Test Products / Regional", tone: "dark" },
    { id: "drink", label: "Drink", tone: "dark" },
    { id: "lunch-bundles", label: "Lunch Bundles", tone: "gold" }
  ];

  const mainItems = [
    ["Angus Maximus",1,1,"gold","burger"],
    ["Sourdough Star Menu",1,2,"gold","combo"],
    ["Cali XL Menu",1,4,"gold","combo"],
    ["Fish Sandwich Menu",1,5,"blue","combo"],
    ["Famous Star Menu",2,1,"red","combo"],
    ["Western Bacon Menu",2,2,"red","combo"],
    ["Angus Steakhouse Menu",2,5,"gold","combo"],
    ["Big Carl Menu",3,1,"red","combo"],
    ["Guacamole Bacon Menu",3,2,"red","combo"],
    ["Spicy Western Menu",3,3,"red","combo"],
    ["HB Chicken Sandwich Menu",4,1,"red","combo"],
    ["Jalapeno Thickburger Menu",4,2,"red","combo"],
    ["Chicken Tenders / Stars",5,1,"red","chicken"],
    ["El Diablo Menu",5,2,"red","combo"],
    ["Double Deals Menu",6,2,"purple","combo"],
    ["Kids Menu",6,3,"red","combo"],
    ["Big Hamburger",7,1,"purple","burger"],
    ["Big Cheeseburger",7,2,"purple","burger"],
    ["Small Fry",9,1,"blue","side"],
    ["Medium Fry",9,2,"blue","side"],
    ["Large Fry",9,3,"blue","side"],
    ["6 Pc Jalapeno Poppers",9,4,"gold","side"],
    ["Dessert Menu",8,5,"red","dessert"],
    ["Waffle Fries",10,1,"blue","side"],
    ["Onion Rings",10,2,"blue","side"],
    ["9 Pc Jalapeno Poppers",10,4,"gold","side"],
    ["Small Beverage",11,1,"blue","drink"],
    ["Medium Beverage",11,2,"blue","drink"],
    ["Large Beverage",11,3,"blue","drink"],
    ["Dasani Water",11,4,"blue","drink"],
    ["Vanilla Shake",12,1,"blue","drink"],
    ["Chocolate Shake",12,2,"blue","drink"],
    ["Strawberry Shake",12,3,"blue","drink"],
    ["Cookies n Cream Shake",12,4,"blue","drink"]
  ];

  const menuByCategory = {
    "breakfast": [
      ["Monster Biscuit",1,1,"gold","breakfast"],["Bacon, Egg & Cheese Biscuit",1,2,"gold","breakfast"],
      ["Sausage, Egg & Cheese Biscuit",1,3,"gold","breakfast"],["Breakfast Burger",1,4,"red","breakfast"],
      ["Loaded Breakfast Burrito",1,5,"red","breakfast"],["Biscuit",2,1,"blue","breakfast"],
      ["French Toast Dips",2,2,"blue","breakfast"],["Hash Rounds",2,3,"blue","side"],
      ["Breakfast Sandwich",2,4,"red","breakfast"],["Coffee",2,5,"blue","drink"],
      ["Small Beverage",3,1,"blue","drink"],["Medium Beverage",3,2,"blue","drink"],["Large Beverage",3,3,"blue","drink"]
    ],
    "side-other": [
      ["Small Fry",1,1,"blue","side"],["Medium Fry",1,2,"blue","side"],["Large Fry",1,3,"blue","side"],
      ["Waffle Fries",1,4,"blue","side"],["Onion Rings",1,5,"blue","side"],
      ["6 Pc Jalapeno Poppers",2,1,"gold","side"],["9 Pc Jalapeno Poppers",2,2,"gold","side"],
      ["Fried Zucchini",2,3,"blue","side"],["Dessert Menu",2,4,"red","dessert"],
      ["Chocolate Chip Cookie",2,5,"purple","dessert"],["Kids Meal",3,1,"red","combo"]
    ],
    "regional": [
      ["Angus Maximus",1,1,"gold","burger"],["Sourdough Star Menu",1,2,"gold","combo"],
      ["Cali XL Menu",1,3,"gold","combo"],["Fish Sandwich Menu",1,4,"blue","combo"],
      ["Angus Steakhouse Menu",1,5,"gold","combo"],["Big Hamburger",2,1,"purple","burger"],
      ["Big Cheeseburger",2,2,"purple","burger"],["Double Deals Menu",2,3,"purple","combo"]
    ],
    "drink": [
      ["Small Beverage",1,1,"blue","drink"],["Medium Beverage",1,2,"blue","drink"],["Large Beverage",1,3,"blue","drink"],
      ["Dasani Water",1,4,"blue","drink"],["Vanilla Shake",1,5,"blue","drink"],
      ["Chocolate Shake",2,1,"blue","drink"],["Strawberry Shake",2,2,"blue","drink"],
      ["Cookies n Cream Shake",2,3,"blue","drink"],["Coffee",2,4,"blue","drink"],["Iced Tea",2,5,"blue","drink"]
    ],
    "lunch-bundles": [
      ["Famous Star Menu",1,1,"red","combo"],["Western Bacon Menu",1,2,"red","combo"],
      ["Big Carl Menu",1,3,"red","combo"],["Guacamole Bacon Menu",1,4,"red","combo"],
      ["Spicy Western Menu",1,5,"red","combo"],["HB Chicken Sandwich Menu",2,1,"red","combo"],
      ["Double Deals Menu",2,2,"purple","combo"],["Kids Menu",2,3,"red","combo"]
    ]
  };


  // Training submenus model the category-to-product navigation. Store menus vary.
  const submenuItems = {
    "Famous Star Menu": [["Famous Star","burger"],["Double Famous Star","burger"],["Famous Star with Cheese","burger"]],
    "Western Bacon Menu": [["Western Bacon Cheeseburger","burger"],["Double Western Bacon Cheeseburger","burger"]],
    "Big Carl Menu": [["Big Carl","burger"],["Double Big Carl","burger"]],
    "Guacamole Bacon Menu": [["Guacamole Bacon Thickburger","burger"]],
    "Spicy Western Menu": [["Spicy Western Bacon Cheeseburger","burger"]],
    "HB Chicken Sandwich Menu": [["Hand-Breaded Chicken Sandwich","chicken"]],
    "Jalapeno Thickburger Menu": [["Jalapeño Thickburger","burger"]],
    "El Diablo Menu": [["El Diablo","burger"]],
    "Sourdough Star Menu": [["Sourdough Star","burger"]],
    "Cali XL Menu": [["Cali XL","burger"]],
    "Fish Sandwich Menu": [["Fish Sandwich","chicken"]],
    "Angus Steakhouse Menu": [["Angus Steakhouse Burger","burger"]],
    "Dessert Menu": [["Chocolate Chip Cookie","dessert"]],
    "Double Deals Menu": [["Double Deal Burger","burger"]],
    "Kids Menu": [["Kids Hamburger","burger"],["Kids Cheeseburger","burger"],["Kids Chicken Stars","chicken"]],
    "Kids Meal": [["Kids Hamburger","burger"],["Kids Cheeseburger","burger"],["Kids Chicken Stars","chicken"]],
    "Chicken Tenders / Stars": [["Chicken Tenders","chicken"],["Chicken Stars","chicken"]]
  };
  const categoryNames = new Set(Object.keys(submenuItems));
  function isCategoryEntry(item) { return item[4] === "category" || categoryNames.has(item[0]); }

  const modifierNames = [
    "Deli Pickles","Tomato","Lettuce","Mayo","BBQ Sce",
    "Ketchup","Lettuce Wrap","Lrg Amer Ch","Plain","Modifiers"
  ];

  const scenarios = [
    {
      id: "014", title: "Famous Star order", level: "Starter", time: "No time limit",
      description: "A customer wants a Famous Star, 6 Pc Jalapeno Poppers, and a Vanilla Shake.",
      hint: "Open Famous Star Menu to find the actual burger button. The poppers are in Side & Other, and the shake is in the drink buttons.",
      expected: [{name:"Famous Star",qty:1},{name:"6 Pc Jalapeno Poppers",qty:1},{name:"Vanilla Shake",qty:1}]
    },
    {
      id: "015", title: "Western Bacon order", level: "Starter", time: "No time limit",
      description: "Ring in one Western Bacon Cheeseburger, one Waffle Fries, and one Large Beverage.",
      hint: "Open Western Bacon Menu, then select the Western Bacon Cheeseburger product.",
      expected: [{name:"Western Bacon Cheeseburger",qty:1},{name:"Waffle Fries",qty:1},{name:"Large Beverage",qty:1}]
    },
    {
      id: "016", title: "Two Big Carls", level: "Intermediate", time: "Target: 45 sec",
      description: "The customer orders two Double Big Carls and one 9 Pc Jalapeno Poppers.",
      hint: "Open Big Carl Menu, arm Quantity for two, then select Double Big Carl and add the poppers.",
      expected: [{name:"Double Big Carl",qty:2},{name:"9 Pc Jalapeno Poppers",qty:1}]
    },
    {
      id: "017", title: "Chicken and sides", level: "Intermediate", time: "Target: 50 sec",
      description: "One Chicken Tenders / Stars, one Medium Fry, one Onion Rings, and a Chocolate Shake.",
      hint: "The chicken button is in the fifth row of the initial Lunch & Dinner grid.",
      expected: [{name:"Chicken Tenders / Stars",qty:1},{name:"Medium Fry",qty:1},{name:"Onion Rings",qty:1},{name:"Chocolate Shake",qty:1}]
    },
    {
      id: "018", title: "Add a modifier", level: "Advanced", time: "Target: 55 sec",
      description: "Ring in one Big Cheeseburger and add Extra Tomato to it. Then add a Dasani Water.",
      hint: "Select the burger in the ticket first, tap Extra, then tap Tomato in the modifier panel.",
      expected: [{name:"Big Cheeseburger",qty:1,modifiers:["Extra Tomato"]},{name:"Dasani Water",qty:1}]
    },
    {
      id: "019", title: "Build a combo", level: "Advanced", time: "Target: 60 sec",
      description: "Ring in one Big Cheeseburger, one Medium Fry, and one Large Beverage. Use Make Combo to group them.",
      hint: "Add the main item, side, and drink separately. Then tap Make Combo in the category rail and choose all three.",
      expected: [{name:"Big Cheeseburger",qty:1},{name:"Medium Fry",qty:1},{name:"Large Beverage",qty:1}]
    }
  ];

  const state = {
    tab: "orders",
    category: "lunch-dinner",
    subcategory: null,
    mode: "guided",
    selectedScenario: scenarios[0].id,
    order: [],
    selectedLineId: null,
    orderType: "Dine In - Online",
    modifierMode: "",
    nextQuantity: 1,
    quantityArmed: false,
    orderCounter: 0,
    currentScenarioStart: null,
    completed: readCompleted(),
    message: "Ready for order entry",
    orderSent: false
  };

  function readCompleted() {
    try {
      const stored = JSON.parse(localStorage.getItem("cj-pos-completed") || "{}");
      return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
    } catch {
      return {};
    }
  }
  function persistCompleted() {
    try { localStorage.setItem("cj-pos-completed", JSON.stringify(state.completed)); } catch {}
  }
  function uid() { return Math.random().toString(36).slice(2, 10); }
  function selectedScenario() { return scenarios.find(s => s.id === state.selectedScenario) || scenarios[0]; }
  function setMessage(message) {
    state.message = message;
    const target = $("#registerMessage");
    if (target) target.textContent = message;
  }
  function showTab(tab) {
    state.tab = tab;
    $("#ordersPage").classList.toggle("active", tab === "orders");
    $("#registerPage").classList.toggle("active", tab === "register");
    $$(".app-tab").forEach(button => button.classList.toggle("active", button.dataset.tab === tab));
    $("#headerStatus").textContent = tab === "register" ? "Register practice" : "Training session";
    if (tab === "orders") renderOrders();
    if (tab === "register") renderRegister();
  }
  function renderOrders() {
    const list = $("#scenarioList");
    list.innerHTML = "";
    scenarios.forEach((scenario) => {
      const done = state.completed[scenario.id];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "scenario-card" + (state.selectedScenario === scenario.id ? " active" : "") + (done ? " done" : "");
      button.innerHTML = `
        <div class="scenario-card-top"><strong>#${scenario.id} · ${escapeHtml(scenario.title)}</strong><span class="scenario-status">${done ? "Completed" : scenario.level}</span></div>
        <p>${escapeHtml(scenario.description)}</p>`;
      button.addEventListener("click", () => {
        state.selectedScenario = scenario.id;
        renderOrders();
      });
      list.appendChild(button);
    });
    $("#queueCount").textContent = String(Math.max(0, scenarios.length - scenarios.filter(scenario => state.completed[scenario.id]).length)).padStart(2,"0");
    const scenario = selectedScenario();
    const completed = state.completed[scenario.id];
    $("#orderDetailContent").innerHTML = `
      <div class="detail-meta"><span class="meta-chip">ORDER #${scenario.id}</span><span class="meta-chip">${scenario.level}</span><span class="meta-chip">${scenario.time}</span>${completed ? '<span class="meta-chip">Best: ' + completed.score + '%</span>' : ''}</div>
      <h2>${escapeHtml(scenario.title)}</h2>
      <p class="detail-description">“${escapeHtml(scenario.description)}”</p>
      <div class="order-hint"><strong>Training tip:</strong> ${escapeHtml(scenario.hint)}</div>
      <div class="detail-meta"><span class="meta-chip">Accuracy is checked when you send the order</span><span class="meta-chip">No real payment processing</span></div>
      <button class="primary-button" id="startOrderButton" type="button">${completed ? "Practice again" : "Start taking this order"} →</button>
      <p class="fine-print">Store-specific prices and a few local menu options are not configured yet. This prototype uses the button names visible in your register photo.</p>`;
    $("#startOrderButton").addEventListener("click", startSelectedOrder);
  }
  function startSelectedOrder() {
    state.order = [];
    state.selectedLineId = null;
    state.subcategory = null;
    state.orderCounter += 1;
    state.currentScenarioStart = Date.now();
    state.orderSent = false;
    state.nextQuantity = 1;
    state.quantityArmed = false;
    state.modifierMode = "";
    setMessage("Customer #" + selectedScenario().id + ": " + selectedScenario().description);
    showTab("register");
  }
  function renderCategories() {
    const rail = $("#categoryRail");
    rail.innerHTML = "";
    categories.forEach(category => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "category-button" + (state.category === category.id ? " active" : "");
      button.textContent = category.label;
      button.disabled = !!category.disabled;
      if (category.action === "combo") {
        button.addEventListener("click", openComboBuilder);
      } else if (!category.disabled) {
        button.addEventListener("click", () => {
          state.category = category.id;
          state.subcategory = null;
          renderRegister();
        });
      }
      rail.appendChild(button);
    });
  }
  function itemsForCurrentCategory() {
    if (state.subcategory) {
      return (submenuItems[state.subcategory] || []).map(([name,type],index) =>
        [name, Math.floor(index/4)+1, (index%4)+1, type === "chicken" ? "red" : type === "burger" ? "gold" : "blue", type]
      );
    }
    return state.category === "lunch-dinner" ? mainItems : (menuByCategory[state.category] || mainItems);
  }
  function renderMenu() {
    const grid = $("#menuGrid");
    grid.innerHTML = "";
    grid.classList.toggle("submenu-open", Boolean(state.subcategory));
    if (state.subcategory) {
      const back = document.createElement("button");
      back.type = "button";
      back.className = "menu-tile menu-back";
      back.textContent = "‹ Back to categories";
      back.addEventListener("click", () => { state.subcategory = null; renderRegister(); });
      grid.appendChild(back);
      const heading = document.createElement("div");
      heading.className = "menu-section-title";
      heading.textContent = state.subcategory;
      grid.appendChild(heading);
    }
    itemsForCurrentCategory().forEach(item => {
      const [name, row, column, tone, type] = item;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "menu-tile " + tone + (isCategoryEntry(item) ? " menu-category-tile" : "");
      button.textContent = name;
      if (isCategoryEntry(item)) {
        button.setAttribute("aria-haspopup", "true");
        button.addEventListener("click", () => {
          if (!submenuItems[name]) { setMessage("This category's product list has not been configured yet."); return; }
          state.subcategory = name;
          renderRegister();
          setMessage("Opened " + name);
        });
      } else {
        button.addEventListener("click", () => addItem(name, type));
      }
      grid.appendChild(button);
    });
  }
  function renderModifiers() {
    $$("#modifierModes button").forEach(button => {
      button.classList.toggle("active", button.dataset.modifierMode === state.modifierMode);
    });
    const grid = $("#modifierGrid");
    grid.innerHTML = "";
    for (let i = 0; i < 10; i += 1) {
      const blank = document.createElement("div");
      blank.className = "modifier-blank";
      blank.setAttribute("aria-hidden", "true");
      grid.appendChild(blank);
    }
    modifierNames.forEach(name => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "modifier-button";
      button.textContent = name;
      button.addEventListener("click", () => toggleModifier(name));
      grid.appendChild(button);
    });
  }
  function renderTicket() {
    const lines = $("#ticketLines");
    lines.innerHTML = "";
    if (!state.order.length) {
      const empty = document.createElement("div");
      empty.className = "ticket-empty";
      empty.textContent = "New Order";
      lines.appendChild(empty);
    } else {
      state.order.forEach((line) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "ticket-line" + (state.selectedLineId === line.id ? " selected" : "");
        button.dataset.lineId = line.id;
        button.dataset.lineName = line.name;
        button.innerHTML = `<span class="ticket-line-main"><span class="ticket-line-name">${escapeHtml(line.name)}</span><span class="ticket-line-mods">${line.modifiers.length ? escapeHtml(line.modifiers.join(" · ")) : ""}</span></span><span class="ticket-line-qty">×${line.qty}</span>`;
        button.addEventListener("click", () => {
          state.selectedLineId = line.id;
          renderTicket();
          setMessage("Selected " + line.name);
        });
        lines.appendChild(button);
      });
    }
    $("#ticketNumber").textContent = "#" + String(Math.max(1,state.orderCounter)).padStart(3,"0");
    $("#orderTypeLabel").textContent = state.orderType;
    $("#subtotal").textContent = "$0.00";
    $("#tax").textContent = "$0.00";
    $("#total").textContent = "$0.00";
    $("#balance").textContent = "$0.00";
  }
  function renderRegister() {
    renderCategories();
    renderMenu();
    renderModifiers();
    renderTicket();
    setMessage(state.message);
  }
  function addItem(name, type="item") {
    if (state.orderSent) {
      state.order = [];
      state.orderSent = false;
    }
    const qty = state.quantityArmed ? state.nextQuantity : 1;
    state.order.push({ id: uid(), name, type, qty, modifiers: [] });
    state.selectedLineId = state.order[state.order.length-1].id;
    state.quantityArmed = false;
    state.nextQuantity = 1;
    renderTicket();
    setMessage("Added " + (qty > 1 ? qty + " × " : "") + name);
    if (state.mode === "rush") updateTimer();
  }
  function getSelectedLine() {
    return state.order.find(line => line.id === state.selectedLineId) || state.order[state.order.length-1] || null;
  }
  function toggleModifier(name) {
    const line = getSelectedLine();
    if (!line) {
      setMessage("Select an item in the order before adding modifiers.");
      return;
    }
    const isPreconfiguredMenuCombo = line.type === "combo" && !Array.isArray(line.parts);
    if (!["burger","chicken"].includes(line.type) && !isPreconfiguredMenuCombo) {
      setMessage("Topping modifiers are only available for burgers, sandwiches, and chicken items.");
      return;
    }
    if (name === "Modifiers") {
      openEditDialog(line);
      return;
    }
    const fullName = (state.modifierMode ? state.modifierMode + " " : "") + name;
    const existingIndex = line.modifiers.findIndex(mod => mod === fullName);
    if (existingIndex >= 0) {
      line.modifiers.splice(existingIndex,1);
      setMessage("Removed " + fullName + " from " + line.name);
    } else {
      line.modifiers.push(fullName);
      setMessage("Added " + fullName + " to " + line.name);
    }
    state.modifierMode = "";
    renderModifiers();
    renderTicket();
  }
  function openEditDialog(line) {
    const ingredientOptions = modifierNames.filter(name => name !== "Modifiers")
      .map(name => `<option value="${escapeAttr(name)}">${escapeHtml(name)}</option>`).join("");
    showModal("Edit " + line.name, `
      <p>Choose a modifier mode and ingredient. Saving toggles that exact modifier on this order line.</p>
      <label>Modifier mode</label>
      <select id="editMode"><option value="">Standard</option><option>Extra</option><option>Light</option><option>Only</option></select>
      <label>Ingredient / modifier</label>
      <select id="editIngredient">${ingredientOptions}</select>
      <p>Current: ${escapeHtml(line.modifiers.join(", ") || "No modifiers")}</p>
    `, [
      {label:"Cancel",kind:"secondary",action:closeModal},
      {label:"Apply",kind:"primary",action:() => {
        const mode = $("#editMode").value;
        const ingredient = $("#editIngredient").value;
        const modifier = (mode ? mode + " " : "") + ingredient;
        const index = line.modifiers.indexOf(modifier);
        if (index >= 0) line.modifiers.splice(index,1);
        else line.modifiers.push(modifier);
        closeModal(); renderTicket(); setMessage((index >= 0 ? "Removed " : "Added ") + modifier);
      }}
    ]);
  }
  function openComboBuilder() {
    const mains = state.order.filter(line => ["burger","chicken"].includes(line.type));
    const sides = state.order.filter(line => line.type === "side");
    const drinks = state.order.filter(line => line.type === "drink");
    if (!mains.length || !sides.length || !drinks.length) {
      setMessage("Add a main item, a side, and a drink before using Make Combo.");
      return;
    }
    const optionList = lines => lines.map(line => `<option value="${line.id}">${escapeHtml(line.name)} ×${line.qty}</option>`).join("");
    showModal("Make Combo", `
      <p>Choose one main item, one side, and one drink from the current ticket. This recreates the manual combo-grouping flow for practice.</p>
      <label>Main item</label><select id="comboMain">${optionList(mains)}</select>
      <label>Side</label><select id="comboSide">${optionList(sides)}</select>
      <label>Drink</label><select id="comboDrink">${optionList(drinks)}</select>
    `, [
      {label:"Cancel",kind:"secondary",action:closeModal},
      {label:"Create combo",kind:"primary",action:() => {
        const ids = [$("#comboMain").value,$("#comboSide").value,$("#comboDrink").value];
        const chosen = ids.map(id => state.order.find(line => line.id === id));
        if (chosen.some(line => !line) || new Set(ids).size !== 3) {
          setMessage("Choose three different order lines."); return;
        }
        const comboParts = chosen.map(line => ({
          name: line.name,
          type: line.type,
          qty: 1,
          modifiers: [...line.modifiers]
        }));
        const combo = {id:uid(),name:"Combo (" + chosen.map(line => line.name).join(" + ") + ")",type:"combo",qty:1,modifiers:[],parts:comboParts};
        state.order = state.order.filter(line => {
          if (!ids.includes(line.id)) return true;
          if (line.qty > 1) { line.qty -= 1; return true; }
          return false;
        });
        state.order.push(combo);
        state.selectedLineId = combo.id;
        closeModal(); renderTicket(); setMessage("Combo created.");
      }}
    ]);
  }
  function repeatLine() {
    const line = getSelectedLine();
    if (!line) { setMessage("There is no item to repeat."); return; }
    const copy = {...line,id:uid(),modifiers:[...line.modifiers]};
    state.order.push(copy); state.selectedLineId = copy.id;
    renderTicket(); setMessage("Repeated " + line.name);
  }
  function deleteLine() {
    if (!state.selectedLineId) { setMessage("Select an order line to delete."); return; }
    const index = state.order.findIndex(line => line.id === state.selectedLineId);
    if (index < 0) return;
    const [removed] = state.order.splice(index,1);
    state.selectedLineId = state.order[Math.max(0,index-1)]?.id || null;
    renderTicket(); setMessage("Deleted " + removed.name);
  }
  function quantityDialog() {
    showModal("Quantity", `<p>Set the quantity for the next menu item you select.</p><label>Quantity</label><input id="quantityInput" type="number" min="1" max="20" value="2" inputmode="numeric">`, [
      {label:"Cancel",kind:"secondary",action:closeModal},
      {label:"Apply",kind:"primary",action:() => {
        const value = Math.max(1,Math.min(20,Number($("#quantityInput").value)||1));
        state.nextQuantity = value; state.quantityArmed = true;
        closeModal(); setMessage("Quantity " + value + " armed. Select a menu item.");
      }}
    ]);
  }
  function sendOrder() {
    if (!state.order.length) { setMessage("Add items before sending the order."); return; }
    const scenario = selectedScenario();
    const result = scoreOrder(scenario);
    const elapsed = state.currentScenarioStart ? Math.max(1,Math.round((Date.now()-state.currentScenarioStart)/1000)) : 0;
    const targetMatch = scenario.time.match(/Target:\s*(\d+)\s*sec/i);
    const targetSeconds = targetMatch ? Number(targetMatch[1]) : null;
    const speedStatus = !state.currentScenarioStart ? "Practice pace" : targetSeconds === null ? "No speed target" :
      elapsed <= targetSeconds ? "Within target" : "Target missed by " + (elapsed - targetSeconds) + " sec";
    if (state.currentScenarioStart) {
      const previous = state.completed[scenario.id];
      state.completed[scenario.id] = {
        score: result.score,
        bestSeconds: previous ? Math.min(previous.bestSeconds || elapsed, elapsed) : elapsed,
        attempts: (previous?.attempts || 0) + 1
      };
      persistCompleted();
    }
    state.orderSent = true;
    const actions = state.mode === "rush" ? [
      {label:"Next customer",kind:"primary",action:startNextRushOrder},
      {label:"Review orders",kind:"secondary",action:() => { closeModal(); showTab("orders"); }}
    ] : [
      {label:"Review orders",kind:"secondary",action:() => { closeModal(); showTab("orders"); }},
      {label:"New order",kind:"primary",action:() => { closeModal(); state.order=[]; state.selectedLineId=null; state.currentScenarioStart=null; state.orderSent=false; state.nextQuantity=1; state.quantityArmed=false; state.modifierMode=""; renderModifiers(); renderTicket(); setMessage("Ready for the next order."); showTab("register"); }}
    ];
    showModal("Order sent · " + result.score + "%", `
      <div class="score-big">${result.score}<small>%</small></div>
      <p>${result.correct} of ${result.total} expected item/modifier checks matched.</p>
      <div class="result-row"><span>Time</span><strong>${formatTime(elapsed)}</strong></div>
      <div class="result-row"><span>Speed target</span><strong>${speedStatus}</strong></div>
      <div class="result-row"><span>Order accuracy</span><strong>${result.score}%</strong></div>
      <div class="result-row"><span>Items entered</span><strong>${state.order.length} lines</strong></div>
      <p class="muted-copy">${result.feedback}</p>
    `, actions);
    renderOrders();
  }
  function startNextRushOrder() {
    const currentIndex = scenarios.findIndex(scenario => scenario.id === state.selectedScenario);
    state.selectedScenario = scenarios[(currentIndex + 1) % scenarios.length].id;
    state.order = [];
    state.selectedLineId = null;
    state.subcategory = null;
    state.orderCounter++;
    state.currentScenarioStart = Date.now();
    state.orderSent = false;
    state.nextQuantity = 1;
    state.quantityArmed = false;
    state.modifierMode = "";
    closeModal();
    renderOrders();
    setMessage("Next customer: " + selectedScenario().description);
    showTab("register");
  }
  function scoreOrder(scenario) {
    return calculateOrderScore(scenario.expected, state.order);
  }
  function formatTime(seconds) {
    const m = Math.floor(seconds/60), s = seconds%60;
    return String(m).padStart(2,"0") + ":" + String(s).padStart(2,"0");
  }
  function updateTimer() {
    if (!state.currentScenarioStart) return;
    const elapsed = Math.floor((Date.now()-state.currentScenarioStart)/1000);
    $("#headerStatus").textContent = "Order timer " + formatTime(elapsed);
  }
  function cycleOrderType() {
    const types = ["Dine In - Online","Takeout","Drive Thru"];
    state.orderType = types[(types.indexOf(state.orderType)+1)%types.length];
    $("#orderTypeLabel").textContent = state.orderType;
    const destination = $("#destinationLabel");
    if (destination) destination.textContent = state.orderType === "Dine In - Online" ? "Dine In" : state.orderType;
    setMessage("Order type: " + state.orderType);
  }
  function showModal(title, body, actions=[]) {
    $("#modalTitle").textContent = title;
    $("#modalBody").innerHTML = body;
    const row = $("#modalActions");
    row.innerHTML = "";
    actions.forEach(item => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = item.kind === "primary" ? "primary-button" : "secondary-button";
      button.textContent = item.label;
      button.addEventListener("click", item.action);
      row.appendChild(button);
    });
    $("#modalBackdrop").classList.remove("hidden");
  }
  function closeModal() { $("#modalBackdrop").classList.add("hidden"); }
  function infoModal(title, message) {
    showModal(title, "<p>" + escapeHtml(message) + "</p>", [{label:"Close",kind:"primary",action:closeModal}]);
  }
  function handleAction(action) {
    switch(action) {
      case "send-new": sendOrder(); break;
      case "order-queue": showTab("orders"); break;
      case "order-type": cycleOrderType(); break;
      case "cycle-order-type": cycleOrderType(); break;
      case "scroll-ticket-up": $("#ticketLines").scrollTop = 0; break;
      case "scroll-ticket-down": $("#ticketLines").scrollTop = $("#ticketLines").scrollHeight || 0; break;
      case "future-orders": infoModal("Future Orders","Future-order scheduling is not part of this training prototype."); break;
      case "employees": infoModal("Employees","Employee management is excluded from the training simulator."); break;
      case "manager": infoModal("Manager","Manager functions are disabled in this practice simulator."); break;
      case "logout": showTab("orders"); break;
      case "repeat": repeatLine(); break;
      case "delete": deleteLine(); break;
      case "print": showModal("Training receipt", buildReceiptText(), [{label:"Close",kind:"primary",action:closeModal}]); break;
      case "quantity": quantityDialog(); break;
      case "promo": infoModal("Promotions","Promotional pricing is not configured for this store yet."); break;
      case "edit": {
        const line = getSelectedLine();
        if (line) openEditDialog(line); else setMessage("Select an order line to edit.");
        break;
      }
      case "split": infoModal("Split Order","Order splitting is reserved for a later training milestone."); break;
      case "cancel": showModal("Cancel order?", "<p>This clears the current practice ticket. It will not affect a real order.</p>", [
        {label:"Keep order",kind:"secondary",action:closeModal},
        {label:"Cancel ticket",kind:"primary",action:() => { state.order=[]; state.selectedLineId=null; state.currentScenarioStart=null; state.nextQuantity=1; state.quantityArmed=false; state.modifierMode=""; closeModal(); renderModifiers(); renderTicket(); setMessage("Practice ticket cancelled."); }}
      ]); break;
      case "vehicle": infoModal("Vehicle Info","Vehicle details are not needed for this first register prototype."); break;
      case "claim-ocb1": infoModal("Claim OCB 1","This store-specific control is visible in your photo but its workflow is not yet known."); break;
      case "claim-ocb2": infoModal("Claim OCB 2","This store-specific control is visible in your photo but its workflow is not yet known."); break;
      case "gift-card": infoModal("Gift Card","Gift card processing is intentionally simulated and cannot charge or activate cards."); break;
      case "gift-balance": infoModal("Gift Card Balance","No real gift card balance lookups are performed."); break;
      case "reload-gift": infoModal("Reload Gift Card","Real stored-value transactions are not available in this simulator."); break;
      case "total": sendOrder(); break;
    }
  }
  function buildReceiptText() {
    if (!state.order.length) return "<p>No items in the current order.</p>";
    return "<div class='modal-order-list'>" + state.order.map(line =>
      "<div class='modal-order-row'><span>" + escapeHtml(line.qty + " × " + line.name + (line.modifiers.length ? " · " + line.modifiers.join(", ") : "")) + "</span><strong>—</strong></div>"
    ).join("") + "</div><p>Training prices are not configured. No payment was taken.</p>";
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[char]));
  }
  function escapeAttr(value) { return escapeHtml(value).replace(/"/g,"&quot;"); }

  $$(".app-tab").forEach(button => button.addEventListener("click", () => showTab(button.dataset.tab)));
  $$(".pos-nav-button, .footer-actions button, .ticket-scroll-controls button").forEach(button => button.addEventListener("click", () => handleAction(button.dataset.action)));
  $$("#modifierModes button").forEach(button => button.addEventListener("click", () => {
    state.modifierMode = state.modifierMode === button.dataset.modifierMode ? "" : button.dataset.modifierMode;
    renderModifiers();
    setMessage(state.modifierMode ? state.modifierMode + " modifier mode selected." : "Modifier mode cleared.");
  }));
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", event => { if (event.target.id === "modalBackdrop") closeModal(); });
  $$("[data-mode]").forEach(button => button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    $$("[data-mode]").forEach(other => other.classList.toggle("active", other === button));
    $("#headerStatus").textContent = state.mode === "rush" ? "Rush hour practice" : "Training session";
    renderOrders();
  }));

  renderOrders();
  renderRegister();
  window.setInterval(updateTimer, 1000);
})();