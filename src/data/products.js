import mochaImg from "../assets/mocha.jpg";
import vanillaImg from "../assets/vanilla.jpg";
import raatImg from "../assets/raatkirani.jpg";
import hazelImg from "../assets/hazelnut.jpg";
import chocoImg from "../assets/choco-rasp.jpg";

const PRODUCTS = [
  {
    id: 1,
    slug: "mocha-pe-chauka",
    name: "Mocha pe Chauka Instant Coffee - 100g",
    price: 749,
    oldPrice: 999,
    badge: "Save 25%",
    img: mochaImg,
    description:
      "Mocha pe Chauka delivers a chocolate-forward instant coffee experience with velvety notes and a rich finish. Perfect for those who love a dessert-like cup."
  },
  {
    id: 2,
    slug: "vichaar-over-vanilla",
    name: "Vichaar Over Vanilla - 100g",
    price: 749,
    oldPrice: 999,
    badge: "Save 25%",
    img: vanillaImg,
    description:
      "Vichaar Over Vanilla balances smooth instant coffee with rounded vanilla notes — gentle sweetness, great as a morning companion."
  },
  {
    id: 3,
    slug: "raat-ki-rani",
    name: "Raat ki Rani Espresso - 100g",
    price: 749,
    oldPrice: 999,
    badge: "Save 25%",
    img: raatImg,
    description:
      "Raat ki Rani is a bold, espresso-style instant coffee — dark-roasted character, minimal acidity and a long cocoa finish."
  },
  {
    id: 4,
    slug: "nutkhat-hazelnut",
    name: "NutKhat Hazelnut - 100g",
    price: 749,
    oldPrice: 999,
    badge: "Sold out",
    img: hazelImg,
    soldOut: true,
    description:
      "NutKhat Hazelnut adds a nutty, aromatic twist to instant coffee — hazelnut fragrance with a smooth mid-palate. Limited batches."
  },
  {
    id: 5,
    slug: "pyaarbhari-choco-rasp",
    name: "Pyaarbhari Chocolate Raspberry - 100g",
    price: 720,
    oldPrice: 999,
    badge: "Save 28%",
    img: chocoImg,
    description:
      "Chocolate and raspberry combine for a playful, dessert-esque cup. Sweet, tart and full-bodied — a crowd pleaser."
  }
];

export default PRODUCTS;
