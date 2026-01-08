import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  let topIcon = document.getElementById("topIcon");
  let bottomIcon = document.getElementById("bottomIcon");
  let cardNumber = document.getElementById("cardNumber");
  let changeButton = document.getElementById("changeButton");
  let changeDimensionsButton = document.getElementById("changeDimensions");
  let timer = document.getElementById("timer");
  let sec = 120;

  let suits = ["♠", "♥", "♦", "♣"];
  let cardValues = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10","J","Q","K"];

  function randomizer(arr) {
    let random = Math.floor(Math.random() * arr.length);
    return arr[random];
  }

  function changeDimensions() {
    let card = document.getElementById("gameCard");
    let width = document.getElementById("cardWidth").value;
    let height = document.getElementById("cardHeight").value;
    if (width > 0) { 
      card.style.width = width + "px";
      card.style.padding = "auto";
    }
    if (height > 0) {
      card.style.height = height + "px";
      card.style.padding = "auto";
    }
  }

  
  changeDimensionsButton.addEventListener("click", changeDimensions);

  function updateCard() {
    let suit = randomizer(suits);
    let value = randomizer(cardValues);

    topIcon.innerHTML = suit + value;
    bottomIcon.innerHTML = value + suit;
    cardNumber.innerHTML = value;

    if (suit === "♥" || suit === "♦") {
      for (let element of [topIcon, bottomIcon]) {
        element.classList.add("hearts", "diamonds");
        element.classList.remove("spades", "clubs");
      }
    } else {
      for (let element of [topIcon, bottomIcon]) {
        element.classList.add("spades", "clubs");
        element.classList.remove("hearts", "diamonds");
      }
    }
  }

  changeButton.addEventListener("click", updateCard);
  updateCard();  

  function startTimer() {
    let minutes, seconds;
    let countdown = setInterval(function() {
      minutes = Math.floor(sec / 60);
      seconds = sec % 60;
      seconds = seconds < 10 ? "0" + seconds : seconds;
      timer.textContent = minutes + ":" + seconds;
      if (sec <= 0) {
        clearInterval(countdown);
        updateCard();
        sec = 120; 
        startTimer(); 
        return;
      }
      sec--;
    }, 1000);
  }

  startTimer(); 

};
