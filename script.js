const btn = document.querySelector("#btn");
const formDiv = document.querySelector(".form");
const cross = document.querySelector(".cross");
const form = document.querySelector("form");
const box = document.querySelector(".box")

const gameArr = [];
let editIndex = null;

let ui = () =>{
    box.innerHTML = "";
    gameArr.forEach((elem,index) => {
        box.innerHTML += `<div id="box-card">
                <div class="img-box">
                    <img src="${elem.gameImg}"
                        alt="">
                </div>
                <h3 class="game-name">${elem.gameName}</h3>
                <div class="text">
                    <h4>Price : ${elem.gamePrice}</h4>
                    <h4>Device : ${elem.gamedevice}</h4>
                </div>
                <div id="btns">
                    <button onClick="editGame('${elem.gameName}')" id="edit">Edit</button>
                    <button onClick="deleteGame('${index}')" id="delete">Delete</button>
                </div>
            </div>`
    });
};

btn.addEventListener("click", () =>{
    formDiv.style.display = "flex";

});

cross.addEventListener("click", () =>{
    formDiv.style.display = "none";
});

form.addEventListener("submit",(event) => {
    event.preventDefault();

   let gameName =  event.target[0].value;   
   let gamePrice =  event.target[1].value;   
   let gamedevice =  event.target[2].value;   
   let gameImg =  event.target[3].value;     

    if(gameName.trim() === "" || gamePrice.trim() === "" || gamedevice.trim() === "" || gameImg.trim() === ""){
       alert("Please fill all the requirement");
       return;
    }

   let obj = {
    gameName,
    gamePrice,
    gamedevice,
    gameImg
   }
//edit condition

     if(editIndex === null){
        gameArr.push(obj);
    }else{
        gameArr[editIndex] = obj;
        editIndex = null;
    }

   ui();
   form.reset();
   formDiv.style.display = "none";
});

//edit button
const editGame =  (name) => {
    let gameN = gameArr.find((elem) => elem.gameName === name);
    formDiv.style.display = "flex";

    editIndex = gameArr.findIndex((elem) => elem.gameName === name);

    form[0].value = gameN.gameName
    form[1].value = gameN.gamePrice
    form[2].value = gameN.gamedevice
    form[3].value = gameN.gameImg
    ui();
};

const deleteGame = (index) => {
    gameArr.splice(index,1);
    ui();
};