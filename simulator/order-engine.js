export function expandOrderLines(lines) {
  const expanded = [];
  for (const line of lines || []) {
    const quantity = Math.max(0, Math.floor(Number(line.qty) || 0));
    if (line.type === "combo" && Array.isArray(line.parts)) {
      for (let unit = 0; unit < quantity; unit += 1) {
        for (const part of line.parts) {
          const partQty = Math.max(0, Math.floor(Number(part.qty) || 1));
          for (let partUnit = 0; partUnit < partQty; partUnit += 1) {
            expanded.push({
              name: part.name,
              modifiers: [...(part.modifiers || [])]
            });
          }
        }
      }
    } else {
      for (let unit = 0; unit < quantity; unit += 1) {
        expanded.push({
          name: line.name,
          modifiers: [...(line.modifiers || [])]
        });
      }
    }
  }
  return expanded;
}

function modifierKey(modifiers) {
  return [...(modifiers || [])].sort().join("|");
}

export function scoreOrder(expectedLines, actualLines) {
  const expected = expandOrderLines(expectedLines);
  const actual = expandOrderLines(actualLines);
  const used = new Set();
  let correct = 0;

  for (const wanted of expected) {
    const key = modifierKey(wanted.modifiers);
    const index = actual.findIndex((got, i) =>
      !used.has(i) &&
      got.name === wanted.name &&
      modifierKey(got.modifiers) === key
    );
    if (index >= 0) {
      used.add(index);
      correct += 1;
    }
  }

  const total = Math.max(expected.length, actual.length);
  const missing = expected.length - correct;
  const extra = actual.length - used.size;
  const score = total === 0 ? 100 : Math.round((correct / total) * 100);
  let feedback = "Perfect order. Everything requested was entered.";
  if (missing > 0 && extra > 0) {
    feedback = "Some items or modifiers were missing, and extra items were entered. Compare the request with the ticket.";
  } else if (missing > 0) {
    feedback = "Some requested items or modifiers are missing. Check the customer request and ticket.";
  } else if (extra > 0) {
    feedback = "Extra items or modifiers were entered. Compare the request with the ticket.";
  }

  return { score, correct, total, missing, extra, feedback };
}
