const tileItems = [
  {
    id: 1,
    title: "Молоко, сыр, яйцо",
    image: "../images/katalog/sut.png",
   wide: true
  },
  {
    id: 2,
    title: "Хлеб",
    image: "../images/katalog/non.png"
  },
  {
    id: 3,
    title: "Фрукты и овощи",
    image: "../images/katalog/sabzavot.png"
  },
  {
    id: 4,
    title: "Замороженные продукты",
    image: "../images/katalog/muz.png"
  },
  {
    id: 5,
    title: "Напитки",
    image: "../images/katalog/napitka.png"
  },
    {
    id: 6,
    title: "Кондитерские изделия",
    image: "../images/katalog/shrinliklar.png"
  },
  {
    id: 7,
    title: "Чай, кофе",
    image: "../images/katalog/kofe-choy.png"
  },
  {
    id: 8,
    title: "Бакалея",
    image: "../images/katalog/bakelay.png"
  },
  {
    id: 9,
    title: "Здоровое питание",
    image: "../images/katalog/pitaniy.png"
  },
  {
    id: 10,
    title: "Зоотовары",
    image: "../images/katalog/jivotniy.png",
    wide: true
  },
  {
    id: 11,
    title: "Детское питание",
    image: "../images/katalog/chaqaloq.png"
  },
  {
    id: 12,
    title: "Мясо, птица, колбаса",
    image: "../images/katalog/kalbasa.png",
   wide: true
  },
  {
    id: 13,
    title: "Непродовольственные товары",
    image: "../images/katalog/tovar.png"
  }
];

function createTileCard(el) {
  let tile = document.createElement("article");
  tile.className = "tile-unit";

  let img = document.createElement("img");
  img.className = "tile-media";
  img.src = el.image;
  img.alt = el.title;

  let overlay = document.createElement("div");
  overlay.className = "tile-fade";

  let title = document.createElement("p");
  title.className = "tile-label";
  title.innerHTML = el.title;

  overlay.append(title);

  tile.append(
    img,
    overlay
  );

  return tile;
}

let tileBoard = document.getElementById("tileBoard");

tileItems.map(el => {
  let card = createTileCard(el);

  if (el.wide) {
    card.classList.add("tile-unit--wide");
  }
  // farq qiladigan card uchun
  if (el.id === 7) {  // misol uchun 7-chi card
    card.classList.add("tile-unit--special");
  }
  tileBoard.append(card);
});
