const loading=document.querySelector(".loading");
window.addEventListener("load", ()=>{
  loading.classList.add("loading-hidden")
})
function toggleCatalog() {
  document.getElementById("catalog").classList.toggle("active");
}
function getCardsRow(el) {
  let productCard = document.createElement("div");
  productCard.className = "product-card";
  //
  let productCardimg = document.createElement("img");
  productCardimg.className="back-img"
  productCardimg.src = el.images[0];
  productCardimg.alt = "card";
  //
  let productCardlike = document.createElement("img");
  productCardlike.src="../images/product-cards/Button.png"
  productCardlike.className="span"
  //
  let productCardDiscount = document.createElement("div");
  productCardDiscount.innerHTML = el.discount;
  //
  let productCardTitle = document.createElement("h2");
  productCardTitle.className="description"
  productCardTitle.innerHTML = el.description;
  //
  let productCardPrice = document.createElement("p");
  productCardPrice.className="price-new"
  productCardPrice.innerHTML = el.category;
  //
  let productCardpone = document.createElement("p");
  productCardpone.className="price-old"
  productCardpone.innerHTML = el.price;
  //
 let productCardstar=document.createElement("img")
 productCardstar.className="star"
 productCardstar.src=el.rating;
 productCardstar.alt="star";
  //
  let productCardButton = document.createElement("button");
  productCardButton.innerHTML = "В корзину";
  //
  productCard.append(
    productCardimg,
    productCardDiscount,
    productCardlike,
    productCardPrice,
    productCardpone,
    productCardTitle,
    productCardstar,
    productCardButton
  );
  return productCard;
}
let productRow = document.querySelector(".product-row");

products.map((el, i, arr) => {
  let card = getCardsRow(el);
  productRow.append(card);
});

//section2//////////////////
function getCardsRow2(el) {
  let productCard = document.createElement("div");
  productCard.className = "product-card";
  //
  let productCardimg = document.createElement("img");
  productCardimg.className="back-img"
  productCardimg.src = el.images[0];
  productCardimg.alt = "card";
  //
  let productCardlike = document.createElement("img");
  productCardlike.src="../images/product-cards/Button.png"
  productCardlike.className="span"
  //
  let productCardDiscount = document.createElement("div");
  productCardDiscount.innerHTML = el.discount;
  //
  let productCardTitle = document.createElement("h2");
  productCardTitle.className="description"
  productCardTitle.innerHTML = el.description;
  //
  let productCardPrice = document.createElement("p");
  productCardPrice.className="price-new"
  productCardPrice.innerHTML = el.category;
  //
 let productCardstar=document.createElement("img")
 productCardstar.className="star"
 productCardstar.src=el.rating;
 productCardstar.alt="star";
  //
  let productCardButton = document.createElement("button");
  productCardButton.innerHTML = "В корзину";
  //
  productCard.append(
    productCardimg,
    productCardDiscount,
    productCardlike,
    productCardPrice,
    productCardTitle,
    productCardstar,
    productCardButton
  );
  return productCard;
}
let productRow2 = document.querySelector(".product2-row");

products2.map((el, i, arr) => {
  let card = getCardsRow2(el);
  productRow2.append(card);
});


//section2//////////////////
function getCardsRow3(el) {
  let productCard = document.createElement("div");
  productCard.className = "product-card";
  //
  let productCardimg = document.createElement("img");
  productCardimg.className="back-img"
  productCardimg.src = el.images[0];
  productCardimg.alt = "card";
  //
  let productCardlike = document.createElement("img");
  productCardlike.src="../images/product-cards/Button.png"
  productCardlike.className="span"
  //
  let productCardDiscount = document.createElement("div");
  productCardDiscount.innerHTML = el.discount;
  //
  let productCardTitle = document.createElement("h2");
  productCardTitle.className="description"
  productCardTitle.innerHTML = el.description;
  //
  let productCardPrice = document.createElement("p");
  productCardPrice.className="price-new"
  productCardPrice.innerHTML = el.category;
  //
 let productCardstar=document.createElement("img")
 productCardstar.className="star"
 productCardstar.src=el.rating;
 productCardstar.alt="star";
  //
  let productCardButton = document.createElement("button");
  productCardButton.innerHTML = "В корзину";
  //
  productCard.append(
    productCardimg,
    productCardDiscount,
    productCardlike,
    productCardPrice,
    productCardTitle,
    productCardstar,
    productCardButton
  );
  return productCard;
}
let productRow3 = document.querySelector(".product3-row");

products3.map((el, i, arr) => {
  let card = getCardsRow3(el);
  productRow3.append(card);
});
