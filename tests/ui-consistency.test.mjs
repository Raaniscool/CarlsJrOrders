import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [html, css, app, landscapeScript] = await Promise.all([
  readFile(resolve(root, "index.html"), "utf8"),
  readFile(resolve(root, "styles.css"), "utf8"),
  readFile(resolve(root, "app.js"), "utf8"),
  readFile(resolve(root, "scripts/set-ios-landscape.py"), "utf8")
]);

test("app has exactly the two requested top-level tabs", () => {
  const tabs = [...html.matchAll(/class="app-tab[^"]*" data-tab="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(tabs, ["orders", "register"]);
});

test("register keeps the reference screen's four main work areas", () => {
  for (const marker of ['class="ticket-panel"', 'class="category-rail"', 'class="menu-area"', 'class="modifier-panel"']) {
    assert.ok(html.includes(marker), "Missing register area: " + marker);
  }
  assert.ok(html.indexOf('class="ticket-panel"') < html.indexOf('class="category-rail"'));
  assert.ok(html.indexOf('class="category-rail"') < html.indexOf('class="menu-area"'));
  assert.ok(html.indexOf('class="menu-area"') < html.indexOf('class="modifier-panel"'));
});

test("register grid geometry uses readable auto-flow tiles and preserves the category rail", () => {
  assert.match(css, /grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /grid-auto-rows:\s*minmax\(54px,\s*1fr\)/);
  assert.match(css, /grid-template-rows:\s*repeat\(8,\s*minmax\(0,\s*1fr\)\)/);
  assert.ok(css.includes("overflow-x: auto"));
});
test("modifier ingredients remain in the lower rows like the reference screen", () => {
  assert.match(css, /\.modifier-grid \{[^}]*grid-template-rows:\s*repeat\(10,\s*minmax\(0,1fr\)\)/);
  assert.ok(app.includes("for (let i = 0; i < 10; i += 1)"), "Expected five blank rows above five ingredient rows");
});

test("all placed menu items fit in the 12 by 5 grid and have unique coordinates per category", () => {
  const mainMatch = app.match(/const mainItems = \[([\s\S]*?)\n  \];/);
  assert.ok(mainMatch, "mainItems array not found");
  const categoryMatch = app.match(/const menuByCategory = \{([\s\S]*?)\n  \};/);
  assert.ok(categoryMatch, "menuByCategory object not found");
  const arrays = [mainMatch[1], ...[...categoryMatch[1].matchAll(/"[^"]+":\s*\[([\s\S]*?)\]/g)].map(match => match[1])];
  assert.ok(arrays.length >= 5, "Expected the main menu and category-specific layouts");
  for (const arraySource of arrays) {
    const placements = [...arraySource.matchAll(/\["([^"]+)",\s*(\d+),\s*(\d+),\s*"[^"]+",\s*"[^"]+"\]/g)];
    const used = new Set();
    for (const placement of placements) {
      const [, name, row, column] = placement;
      const r = Number(row), c = Number(column);
      assert.ok(r >= 1 && r <= 12, name + " has invalid menu row " + r);
      assert.ok(c >= 1 && c <= 5, name + " has invalid menu column " + c);
      const position = r + ":" + c;
      assert.ok(!used.has(position), "Two items overlap at " + position);
      used.add(position);
    }
  }
});

test("every practice order expected item exists in a configured menu category", () => {
  const configured = new Set([
    ...[...app.matchAll(/\["([^"]+)",\s*\d+,\s*\d+,\s*"[^"]+",\s*"[^"]+"\]/g)].map(match => match[1]),
    ...[...app.matchAll(/\["([^"]+)",\s*"[^"]+"\]/g)].map(match => match[1])
  ]);
  const expectedBlock = app.match(/const scenarios = \[([\s\S]*?)\n  \];/);
  assert.ok(expectedBlock, "Practice scenarios not found");
  const expectedNames = [...expectedBlock[1].matchAll(/name:\s*"([^"]+)"/g)].map(match => match[1]);
  assert.ok(expectedNames.length > 0, "No expected menu items found in scenarios");
  for (const name of expectedNames) assert.ok(configured.has(name), "Scenario references missing item: " + name);
});

test("all register buttons bind through a collection selector", () => {
  assert.ok(app.includes('$(".pos-nav-button, .footer-actions button, .ticket-scroll-controls button").forEach'));
});

test("every register action has a handler", () => {
  const htmlActions = new Set([...html.matchAll(/data-action="([^"]+)"/g)].map(match => match[1]));
  const handledActions = new Set([...app.matchAll(/case "([^"]+)":/g)].map(match => match[1]));
  for (const action of htmlActions) assert.ok(handledActions.has(action), "No handler for action: " + action);
});

test("ticket has scroll arrows and the register status strip", () => {
  assert.ok(html.includes('data-action="scroll-ticket-up"'));
  assert.ok(html.includes('data-action="scroll-ticket-down"'));
  assert.ok(html.includes('class="pos-statusbar"'));
  assert.ok(html.includes('id="destinationLabel"'));
});

test("landscape instruction and native orientation settings agree", () => {
  assert.ok(html.includes('id="rotateNotice"'));
  assert.match(css, /@media \(orientation:\s*portrait\)/);
  assert.ok(landscapeScript.includes("UIInterfaceOrientationLandscapeLeft"));
  assert.ok(landscapeScript.includes("UIInterfaceOrientationLandscapeRight"));
});

test("scoring engine is wired into the register app", () => {
  assert.ok(app.startsWith('import { scoreOrder as calculateOrderScore }'));
  assert.ok(app.includes("calculateOrderScore(scenario.expected, state.order)"));
});

test("Capacitor build includes every local module imported by the app", () => {
  const buildScriptPath = resolve(root, "scripts/build-web.mjs");
  return readFile(buildScriptPath, "utf8").then(buildScript => {
    assert.ok(app.includes('./simulator/order-engine.js'));
    assert.ok(buildScript.includes('simulator/order-engine.js'));
    assert.ok(buildScript.includes('resolve(output, "simulator")'));
  });
});

test("category tiles navigate into product submenus and provide a back action", () => {
  assert.ok(app.includes("const submenuItems = {"));
  assert.ok(app.includes("state.subcategory = name;"));
  assert.ok(app.includes('back.textContent = "‹ Back to categories";'));
  assert.ok(app.includes('button.addEventListener("click", () => addItem(name, type));'));
});
test("category selection resets the nested menu", () => {
  assert.ok(app.includes("state.category = category.id;\n          state.subcategory = null;"));
});
test("landscape menu tiles and footer controls remain readable", () => {
  assert.ok(css.includes("overflow-x: auto"));
  assert.match(css, /font-size: clamp\(10px, 1\.25vw, 14px\)/);
  assert.ok(css.includes("grid-template-columns: repeat(3, minmax(0,1fr))"));
});

test("practice scenarios expect orderable products, not category navigation labels", () => {
  const scenarioBlock = app.match(/const scenarios = \[([\s\S]*?)\n  \];/);
  assert.ok(scenarioBlock);
  assert.ok(!scenarioBlock[1].includes('name:"Famous Star Menu"'));
  assert.ok(!scenarioBlock[1].includes('name:"Western Bacon Menu"'));
  assert.ok(!scenarioBlock[1].includes('name:"Big Carl Menu"'));
  assert.ok(scenarioBlock[1].includes('name:"Famous Star"'));
  assert.ok(scenarioBlock[1].includes('name:"Western Bacon Cheeseburger"'));
});
test("phone footer actions keep a readable minimum width", () => {
  assert.match(css, /\.footer-actions button \{ flex: 0 0 66px; min-width: 66px; \}/);
});
