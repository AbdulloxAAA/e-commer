const products = [
  {
    id: 1,
    name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»",
    rating:"★★",
    price: "599,99 ₽",
    img: "../images/product-cards/qimmat-kapchonni.png",
  },
  {
    id: 2,
    name: "Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчичон ",
     rating:"★★★★★",
    price: "44,50 ₽",
    img: "../images/product-cards/yogli-kapchonni.png",
  },
  {
    id: 3,
    name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»",
     rating:"★★",
    price: "159,99 ₽",
    img: "../images/product-cards/sasiska.png",
  },
  {
    id: 4,
    name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»",
     rating:"★★",
    price: "49,39 ₽",
    img: "../images/product-cards/kefir.png",
  },
  {
    id: 5,
    name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»",
     rating:"★★",
    price: "77,99 ₽",
    img: "../images/product-cards/gosht-harom.png",
  },
  {
    id: 6,
    name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»",
     rating:"★★",
    price: "159,99 ₽",
    img: "../images/product-cards/sasiska.png",
  },
  {
    id: 7,
    name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»",
     rating:"★★",
    price: "599,99 ₽",
    img: "../images/product-cards/qimmat-kapchonni.png",
  },
  {
    id: 8,
    name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»",
     rating:"★★",
    price: "49,39 ₽",
    img: "../images/product-cards/kefir.png",
  },
];

const productsRow = document.querySelector(".products-row");

function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";

  const img = document.createElement("img");
  img.src = product.img;

  const content = document.createElement("div");
  content.className = "card-content";

  const price = document.createElement("div");
  price.className = "price";
  price.textContent = product.price;

  const name = document.createElement("div");
  name.className = "name";
  name.textContent = product.name;

  const rating = document.createElement("div");
  rating.className = "rating";
  rating.innerHTML = product.rating; // simple static rating

  const button = document.createElement("button");
  button.className = "add-btn";
  button.textContent = "В корзину";

  content.append(price, name, rating, button);
  card.append(img, content);

  return card;
}

products.forEach((product) => {
  productsRow.append(createProductCard(product));
});
