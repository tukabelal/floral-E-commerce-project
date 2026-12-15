// Copy for the footer pages, kept out of the component file.
const DEMO_NOTE =
  "Bloom & Beyond is a portfolio project, not a live shop. The catalogue is sample data and nothing here takes orders or stores customer details.";

export const INFO_PAGES = [
  {
    slug: "about",
    path: "/about",
    title: "About Us",
    body: [
      "Bloom & Beyond is a plant and garden shop front end: a catalogue of plants, pots and tools with search, product pages and a cart.",
      "It is also the project where I practise backend work. The pages load their data from a small Express API in the same repository, and the README explains how to run it.",
      DEMO_NOTE,
    ],
  },
  {
    slug: "privacy",
    path: "/privacy",
    title: "Privacy Policy",
    body: [
      "There is nothing to collect here. The cart stays in your browser, and an account only stores the name, email and password you type while the API is running on your own machine.",
      DEMO_NOTE,
    ],
  },
  {
    slug: "terms",
    path: "/terms",
    title: "Terms & Conditions",
    body: [
      "No orders are placed and no payment is taken. Everything on this site is for demonstration.",
      DEMO_NOTE,
    ],
  },
  {
    slug: "shipping",
    path: "/shipping",
    title: "Shipping Policy",
    body: ["Nothing ships. This page exists so the footer links go somewhere real.", DEMO_NOTE],
  },
  {
    slug: "refund",
    path: "/refund",
    title: "Refund Policy",
    body: ["Nothing is charged, so there is nothing to refund.", DEMO_NOTE],
  },
  {
    slug: "customer-service",
    path: "/customer-service",
    title: "Customer Service",
    body: [
      "Questions about the code rather than the plants? Open an issue on the GitHub repository and I will answer there.",
      DEMO_NOTE,
    ],
  },
];
