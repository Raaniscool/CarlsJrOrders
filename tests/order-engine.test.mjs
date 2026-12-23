import test from "node:test";
import assert from "node:assert/strict";
import { expandOrderLines, scoreOrder } from "../simulator/order-engine.js";

test("scores a completely correct order", () => {
  const expected = [{name:"Famous Star Menu",qty:1},{name:"Vanilla Shake",qty:1}];
  assert.equal(scoreOrder(expected, expected).score, 100);
});

test("detects a missing item", () => {
  const expected = [{name:"Famous Star Menu",qty:1},{name:"Vanilla Shake",qty:1}];
  const result = scoreOrder(expected, [{name:"Famous Star Menu",qty:1}]);
  assert.equal(result.score, 50);
  assert.equal(result.missing, 1);
  assert.equal(result.extra, 0);
});

test("detects an extra item", () => {
  const expected = [{name:"Famous Star Menu",qty:1}];
  const actual = [{name:"Famous Star Menu",qty:1},{name:"Onion Rings",qty:1}];
  const result = scoreOrder(expected, actual);
  assert.equal(result.score, 50);
  assert.equal(result.extra, 1);
});

test("expands quantity correctly", () => {
  const lines = [{name:"Big Carl Menu",qty:2,modifiers:[]}];
  assert.equal(expandOrderLines(lines).length, 2);
  assert.equal(scoreOrder(lines, lines).score, 100);
});

test("requires exact modifiers", () => {
  const expected = [{name:"Big Cheeseburger",qty:1,modifiers:["Extra Tomato"]}];
  assert.equal(scoreOrder(expected, expected).score, 100);
  const wrong = [{name:"Big Cheeseburger",qty:1,modifiers:["Light Tomato"]}];
  assert.equal(scoreOrder(expected, wrong).score, 0);
});

test("compares duplicate items one at a time", () => {
  const expected = [{name:"Medium Fry",qty:2}];
  const actual = [{name:"Medium Fry",qty:1},{name:"Medium Fry",qty:1}];
  assert.equal(scoreOrder(expected, actual).score, 100);
});

test("flattens a manually-created combo into its component items", () => {
  const expected = [
    {name:"Big Cheeseburger",qty:1},
    {name:"Medium Fry",qty:1},
    {name:"Large Beverage",qty:1}
  ];
  const actual = [{
    name:"Training Combo",
    type:"combo",
    qty:1,
    parts:[
      {name:"Big Cheeseburger",qty:1,modifiers:[]},
      {name:"Medium Fry",qty:1,modifiers:[]},
      {name:"Large Beverage",qty:1,modifiers:[]}
    ]
  }];
  assert.equal(scoreOrder(expected, actual).score, 100);
});

test("combo grouping preserves leftover quantities and modifiers", () => {
  const actual = [{
    name:"Training Combo",
    type:"combo",
    qty:1,
    parts:[
      {name:"Big Cheeseburger",qty:1,modifiers:["Extra Tomato"]},
      {name:"Medium Fry",qty:1,modifiers:[]},
      {name:"Large Beverage",qty:1,modifiers:[]}
    ]
  }, {name:"Medium Fry",qty:1,modifiers:[]}];
  assert.equal(scoreOrder([
    {name:"Big Cheeseburger",qty:1,modifiers:["Extra Tomato"]},
    {name:"Medium Fry",qty:2},
    {name:"Large Beverage",qty:1}
  ], actual).score, 100);
});
