// Deterministic mock per-day availability/pricing for the "View month" calendar.
// No real inventory system behind this — derives a stable, repeatable month of
// price/availability data from each room's existing per-pax price and the
// currently viewed year/month, rather than hand-authoring a day-by-day dataset.
function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return h;
}

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 43758.5453;
  return x - Math.floor(x);
}

export function getMonthLabel(year, month) {
  return new Date(year, month, 1).toLocaleString("en-US", { month: "long", year: "numeric" });
}

export function getFirstWeekday(year, month) {
  return new Date(year, month, 1).getDay();
}

const MONTH_ABBR = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// All mock outboundDate strings ("01 Dec") are within this year.
export const SEARCH_YEAR = 2026;

export function parseOutboundDate(outboundDate) {
  const [dayStr, monthAbbr] = outboundDate.split(" ");
  return { day: parseInt(dayStr, 10), month: MONTH_ABBR.indexOf(monthAbbr), year: SEARCH_YEAR };
}

export function getMonthDays(room, year, month) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const seed = hashSeed(`${room.id}-${year}-${month}`);
  // This room's own outboundDate is already a confirmed available result in
  // the main results table (that's the exact date/price this mock room
  // represents) — the random generator below must never contradict that by
  // marking this one day sold out.
  const confirmed = parseOutboundDate(room.outboundDate);
  const isConfirmedMonth = confirmed.year === year && confirmed.month === month;

  return Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    if (isConfirmedMonth && day === confirmed.day) {
      return { day, available: true, price: room.total };
    }
    const r = pseudoRandom(seed + day * 12.9898);
    const available = r > 0.18;
    const variance = 0.9 + r * 0.3;
    const price = Math.round((room.total * variance) / 5) * 5;
    return { day, available, price };
  });
}

export function hasAvailability(room, year, month) {
  return getMonthDays(room, year, month).some((d) => d.available);
}

// Three-tier green highlight, same hue/saturation family as the design
// system's success color (success-500 is H95 S68 L55), each lightness picked
// from the range verified >=4.5:1 against the same dark text (neutral-900) —
// so the darkest tier never needs to switch to light text to stay AA.
// "best": the single cheapest price this month.
// "second": the next-distinct cheapest price.
// "cheaper": any other day priced below the originally searched date's price.
// "none": everything else, left unhighlighted.
export const TIER_COLORS = {
  best: "rgb(96, 182, 35)", // L42.5%
  second: "rgb(134, 220, 73)", // L57.5%, ~success-500
  cheaper: "rgb(205, 241, 180)", // L82.5%, ~success-100
};

export function getPriceTiers(monthDays, originalPrice) {
  const available = monthDays.filter((d) => d.available);
  const tiers = new Map();
  if (!available.length) return tiers;

  const distinctPrices = [...new Set(available.map((d) => d.price))].sort((a, b) => a - b);
  const bestPrice = distinctPrices[0];
  const secondPrice = distinctPrices[1];

  available.forEach((d) => {
    if (d.price === bestPrice) tiers.set(d.day, "best");
    else if (secondPrice != null && d.price === secondPrice) tiers.set(d.day, "second");
    else if (originalPrice != null && d.price < originalPrice) tiers.set(d.day, "cheaper");
    else tiers.set(d.day, "none");
  });
  return tiers;
}
