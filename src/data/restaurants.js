// Tavola v1 data: real Long Island restaurants and their publicly advertised deals.
// Deals change often, so every restaurant page tells users to confirm with the restaurant.
// Map coordinates are approximate; the "Directions" button uses the full street address.

export const CATEGORIES = [
  "All",
  "Happy Hour",
  "Deals",
  "Brunch",
  "Dinner",
  "Date Night",
  "Drinks",
  "Live Music",
];

export const restaurants = [
  {
    id: "macks-babylon",
    name: "Mack's",
    town: "Babylon",
    address: "94 East Main Street, Babylon, NY 11702",
    cuisine: "American · All-day brunch & dinner",
    emoji: "🍔",
    color: "#e76f51",
    position: [40.6956, -73.3233],
    categories: ["Happy Hour", "Deals", "Brunch", "Dinner"],
    about:
      "A lively spot in the heart of Babylon Village with an all-day menu that mixes brunch and dinner classics.",
    deals: [
      { title: "Burger & Brew Night — $20", when: "Thursdays", details: "Special burger and beer menu. Dine-in only." },
      { title: "Happy Hour at the bar", when: "Wed–Sat, 3–6 PM", details: "Specials served in the bar area." },
    ],
  },
  {
    id: "argyle-grill",
    name: "Argyle Grill & Tavern",
    town: "Babylon",
    address: "90 Deer Park Ave, Babylon, NY 11702",
    cuisine: "American tavern",
    emoji: "🥩",
    color: "#264653",
    position: [40.697, -73.3256],
    categories: ["Happy Hour", "Dinner", "Date Night"],
    about:
      "A neighborhood favorite in Babylon Village, good for groups and special occasions.",
    deals: [{ title: "Happy Hour", when: "Mon–Fri, 4–6 PM", details: "Weekday happy hour." }],
  },
  {
    id: "lilys-babylon",
    name: "Lily's Babylon",
    town: "Babylon",
    address: "345 Deer Park Ave, Babylon, NY 11702",
    cuisine: "American · Bar & lounge",
    emoji: "🌮",
    color: "#2a9d8f",
    position: [40.7035, -73.3262],
    categories: ["Deals", "Brunch", "Drinks", "Live Music", "Happy Hour"],
    about:
      "Lively bar and restaurant with weekend brunch, live music and a patio.",
    deals: [
      { title: "$9.95 Burger Night", when: "Mondays, from 4 PM", details: "Weekly burger night." },
      { title: "Taco Tuesday", when: "Tuesdays, from 4 PM", details: "$12 taco menu + $10 margarita specials." },
    ],
  },
  {
    id: "mary-carrolls",
    name: "Mary Carroll's",
    town: "Babylon",
    address: "121 Deer Park Ave, Babylon, NY 11702",
    cuisine: "Irish pub",
    emoji: "🍺",
    color: "#386641",
    position: [40.6979, -73.3259],
    categories: ["Drinks", "Live Music", "Happy Hour"],
    about:
      "A Babylon Village pub since 1997 with craft beers, a beer garden, a fireplace and live music.",
    deals: [{ title: "Happy Hour", when: "Ask the bar for times", details: "Known for happy hour and craft beer." }],
  },
  {
    id: "babylon-social",
    name: "Babylon Social",
    town: "Babylon",
    address: "100 Deer Park Ave, Babylon, NY 11702",
    cuisine: "American",
    emoji: "🍕",
    color: "#6a4c93",
    position: [40.6973, -73.3254],
    categories: ["Brunch", "Dinner", "Deals"],
    about:
      "American kitchen in Babylon Village with pizzas, mains, daily specials and a brunch specials menu.",
    deals: [
      { title: "Daily Specials", when: "Every day", details: "Rotating specials menu." },
      { title: "Brunch Specials", when: "Brunch hours", details: "Separate brunch specials menu." },
    ],
  },
  {
    id: "hermanas",
    name: "Hermanas Kitchen & Cocktails",
    town: "Lindenhurst",
    address: "136 S Wellwood Ave, Lindenhurst, NY 11757",
    cuisine: "Latin American",
    emoji: "🌶️",
    color: "#d62828",
    position: [40.6851, -73.3736],
    categories: ["Happy Hour", "Dinner", "Date Night", "Drinks"],
    about:
      "Run by three friends, Hermanas serves Hispanic-inspired dishes and cocktails, two minutes from the Lindenhurst LIRR.",
    deals: [{ title: "Winter Happy Hour", when: "Wed & Thu, open to close", details: "Bar only." }],
  },
  {
    id: "restoration-kitchen",
    name: "Restoration Kitchen & Cocktails",
    town: "Lindenhurst",
    address: "49 East Hoffman Ave, Lindenhurst, NY 11757",
    cuisine: "American pub",
    emoji: "💛",
    color: "#f4a261",
    position: [40.6858, -73.3712],
    categories: ["Dinner", "Drinks"],
    about:
      "A nonprofit restaurant in downtown Lindenhurst that donates its net profits to local charities.",
    deals: [{ title: "Eat for a cause", when: "Every visit", details: "Net profits go to local charities." }],
  },
];
