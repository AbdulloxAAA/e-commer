
const cards3=[
    {
        id: 1,
        data:"05.03.2021",
    name: "Режим использования масок и перчаток на территории магазинов",
    description: `Подробная информация о режимах использования масок и перчаток на территории магазинов "ЛЕНТА". Информация обновляется каждый будний день.`,
    images: [
      "../images/stati_cards/st-img1.png",]
    },
     {
        id: 2,
        data:"05.03.2021",
    name: `Весеннее настроение для каждой  лёгкость`,
    description: `8 Марта – это не просто Международный женский день, это ещё день тюльпанов, приятных сюрпризов и праздничных тёплых пожеланий.`,
    images: [
      "../images/stati_cards/st-img3.png",]
    },
     {
        id: 3,
        data:"22.02.2020",
    name: "ЗОЖ или ФАСТФУД. А вы на чьей стороне? Голосуем!",
    description: `Голосуйте за любимые категории, выбирайте категорию-победителя в мобильном приложении и получайте кешбэк 10% баллами в апреле!`,
    images: [
      "../images/stati_cards/st-img2.png",]
    },
     
];
function getStaticCard(el) {
    let statiCard=document.createElement("div");
    statiCard.className="card";
    //
    let statiCardimg=document.createElement("img");
    statiCardimg.src=el.images[0];
    //
    let statiCardData=document.createElement("span");
    statiCardData.innerHTML=el.data;
    statiCardData.className="stati-data"
    //
    let statiCardName=document.createElement("h3");
    statiCardName.innerHTML=el.name;
    //
    let statiCardDescription=document.createElement("p");
    statiCardDescription.innerHTML=el.description;
    //
    let statiCardButton=document.createElement("button");
    statiCardButton.className="stati-btn";
    statiCardButton.innerHTML="Подробнее";
    //
    statiCard.append(
        statiCardimg,
        statiCardData,
        statiCardName,
        statiCardDescription,
        statiCardButton
    );
    return statiCard;
};

let statiRow=document.querySelector(".stati-cards");

cards3.map((el,i,arr)=>{
    let page=getStaticCard(el);
    statiRow.append(page);
});

