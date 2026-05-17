let inputRange = document.getElementById("input-Range");
let yourGuess = document.getElementById("your-Guess");
let endBtn = document.getElementById("end-Btn");
let imgGuess = document.getElementById("img-Guess");
let randomValue = Math.floor(Math.random() * 17);
let pointText = document.getElementById("point-Holder");
let howManyRounds = 0;
yourGuess.textContent = inputRange.value;

inputRange.addEventListener("input", (event) => {
    yourGuess.textContent = inputRange.value
})

const imgData = [{
    imgName:"Image1", 
    imgSrc: "../Pictures/Fortnite-World-Cup-Image.jpg",
    imgDate: 2019
}, {
    imgName: "Image2", 
    imgSrc:"../Pictures/CoronaVirus.jpg",
    imgDate: 2012
},
{
    imgName:"Image3", 
    imgSrc: "../Pictures/beatlesWalking.jpg",
    imgDate: 1969
},

{
    imgName:"Image5", 
    imgSrc: "../Pictures/financialCrisis.jpg",
    imgDate: 2008
},
{
    imgName:"Image6", 
    imgSrc: "../Pictures/finnishFirstWCGold.jpg",
    imgDate: 1995
},
{
    imgName:"Image7", 
    imgSrc: "../Pictures/firstEverBrowser.jpg",
    imgDate: 1990
},
{
    imgName:"Image8", 
    imgSrc: "../Pictures/firstEverIphone.jpg",
    imgDate: 2007
},
{
    imgName:"Image9s", 
    imgSrc: "../Pictures/firstEverMoonLanding.jpg",
    imgDate: 1969
},
{
    imgName:"Image10", 
    imgSrc: "../Pictures/gangnamStyle.jpg",
    imgDate: 2012
},
{
    imgName:"Image11", 
    imgSrc: "../Pictures/gta5Release.jpg",
    imgDate: 2013
},
{
    imgName:"Image13", 
    imgSrc: "../Pictures/minecraftFirstRelease.jpg",
    imgDate: 2009
},
{
    imgName:"Image14", 
    imgSrc: "../Pictures/muhammadAliVsSonnyListon.jpg",
    imgDate: 1964
},
{
    imgName:"Image15", 
    imgSrc: "../Pictures/theBerlinWall.jpg",
    imgDate: 1961
},
{
    imgName:"Image16", 
    imgSrc: "../Pictures/theCreatorYoutubeChannel.png",
    imgDate: 2026
},
{
    imgName:"Image17", 
    imgSrc: "../Pictures/tiktokRelease.jpg",
    imgDate: 2016
},
{
    imgName:"Image18", 
    imgSrc: "../Pictures/windows95.png",
    imgDate: 1995
},
{
    imgName:"Image19", 
    imgSrc: "../Pictures/youtubeFirstVideo.jpg",
    imgDate: 2005
}
]

imgGuess.src = imgData[randomValue].imgSrc

function roundUpdate(){
  randomValue = Math.floor(Math.random() * 17);
  imgGuess.src = imgData[randomValue].imgSrc;
}

function endGame(lastScore){
  const gamePopUp = document.getElementById("game-Popup");
  const finalScore = document.getElementById("final-Score");
  gamePopUp.style.display = 'flex';
  finalScore.textContent = lastScore;
}
 
function updateScore(newScore){
  let currentScore = Number(pointText.textContent);
  let currentScoreNum = Number(currentScore);
  let updatedScore = currentScore + newScore
  pointText.textContent = updatedScore;
  howManyRounds++
 if(howManyRounds < 10){
  roundUpdate();
 }
 else{
  endGame(updatedScore);
 }
}

function submitAnswer(){
  let playerGuess = inputRange.value;

  if(playerGuess == imgData[randomValue].imgDate){
    updateScore(1000);
  }
  else if(playerGuess == imgData[randomValue].imgDate - 5 || playerGuess == imgData[randomValue].imgDate + 5 ){
    updateScore(900);
  }
   else if(playerGuess == imgData[randomValue].imgDate - 10 || playerGuess == imgData[randomValue].imgDate + 10){
   updateScore(800);
  }
   else if(playerGuess == imgData[randomValue].imgDate - 15 || playerGuess == imgData[randomValue].imgDate + 15){
    updateScore(700);
  }
  else if(playerGuess == imgData[randomValue].imgDate - 20 || playerGuess == imgData[randomValue].imgDate + 20){
    updateScore(600);
  }
  else if(playerGuess == imgData[randomValue].imgDate - 25 || playerGuess == imgData[randomValue].imgDate + 25){
    updateScore(500);
  }
  else if(playerGuess == imgData[randomValue].imgDate - 30 || playerGuess == imgData[randomValue].imgDate + 30){
    updateScore(400);
  }
  else if(playerGuess == imgData[randomValue].imgDate - 35 || playerGuess == imgData[randomValue].imgDate + 35){
    updateScore(300);
  }
  else if(playerGuess == imgData[randomValue].imgDate - 40 || playerGuess == imgData[randomValue].imgDate + 40){
    updateScore(200);
  }
  else if(playerGuess == imgData[randomValue].imgDate - 45 || playerGuess == imgData[randomValue].imgDate + 45){
    updateScore(100);
  }
  else if(playerGuess > imgData[randomValue].imgDate && playerGuess < imgData[randomValue].imgDate + 5 || playerGuess < imgData[randomValue].imgDate && playerGuess > imgData[randomValue].imgDate - 5){
    if(playerGuess == imgData[randomValue].imgDate +1 || playerGuess == imgData[randomValue].imgDate -1){
        updateScore(980);
    }
    else if(playerGuess == imgData[randomValue].imgDate +2 || playerGuess == imgData[randomValue].imgDate -2){
    updateScore(960);
  }
    else if(playerGuess == imgData[randomValue].imgDate +3 || playerGuess == imgData[randomValue].imgDate -3){
   updateScore(940);
  }
    else if(playerGuess == imgData[randomValue].imgDate +4 || playerGuess == imgData[randomValue].imgDate -4){
    updateScore(920);
  }

  }
  else if(playerGuess > imgData[randomValue].imgDate + 5 && playerGuess < imgData[randomValue].imgDate + 10 || playerGuess < imgData[randomValue].imgDate -5 && playerGuess > imgData[randomValue].imgDate -10){
    if(playerGuess == imgData[randomValue].imgDate +6 || playerGuess == imgData[randomValue].imgDate -6){
        updateScore(880);
    }
    else if(playerGuess == imgData[randomValue].imgDate +7 || playerGuess == imgData[randomValue].imgDate -7){
    updateScore(860);
  }
    else if(playerGuess == imgData[randomValue].imgDate +8 || playerGuess == imgData[randomValue].imgDate -8){
    updateScore(840);
  }
    else if(playerGuess == imgData[randomValue].imgDate +9 || playerGuess == imgData[randomValue].imgDate -9){
    updateScore(820);
  }
  }
  else if(playerGuess > imgData[randomValue].imgDate + 10 && playerGuess < imgData[randomValue].imgDate + 15 || playerGuess < imgData[randomValue].imgDate -10 && playerGuess > imgData[randomValue].imgDate -15){
    if(playerGuess == imgData[randomValue].imgDate +11 || playerGuess == imgData[randomValue].imgDate -11){
        updateScore(780);
    }
    else if(playerGuess == imgData[randomValue].imgDate +12 || playerGuess == imgData[randomValue].imgDate -12){
    updateScore(760);
  }
    else if(playerGuess == imgData[randomValue].imgDate +13 || playerGuess == imgData[randomValue].imgDate -13){
    updateScore(740);
  }
    else if(playerGuess == imgData[randomValue].imgDate +14 || playerGuess == imgData[randomValue].imgDate -14){
    updateScore(720);
  }
  }
  else if(playerGuess > imgData[randomValue].imgDate + 15 && playerGuess < imgData[randomValue].imgDate + 20 || playerGuess < imgData[randomValue].imgDate -15 && playerGuess > imgData[randomValue].imgDate -20){
    if(playerGuess == imgData[randomValue].imgDate +16 || playerGuess == imgData[randomValue].imgDate -16){
        updateScore(680);
    }
    else if(playerGuess == imgData[randomValue].imgDate +16 || playerGuess == imgData[randomValue].imgDate -16){
    updateScore(660);
  }
    else if(playerGuess == imgData[randomValue].imgDate +16 || playerGuess == imgData[randomValue].imgDate -16){
    updateScore(640);
  }
    else if(playerGuess == imgData[randomValue].imgDate +16 || playerGuess == imgData[randomValue].imgDate -16){
    updateScore(620);
  }
  }
  else if(playerGuess > imgData[randomValue].imgDate + 20 && playerGuess < imgData[randomValue].imgDate + 25 || playerGuess < imgData[randomValue].imgDate -20 && playerGuess > imgData[randomValue].imgDate -25){
    if(playerGuess == imgData[randomValue].imgDate +21 || playerGuess == imgData[randomValue].imgDate -21){
        updateScore(580);
    }
    else if(playerGuess == imgData[randomValue].imgDate +22 || playerGuess == imgData[randomValue].imgDate -22){
    updateScore(560);
  }
    else if(playerGuess == imgData[randomValue].imgDate +23 || playerGuess == imgData[randomValue].imgDate -23){
    updateScore(540);
  }
    else if(playerGuess == imgData[randomValue].imgDate +24 || playerGuess == imgData[randomValue].imgDate -24){
    updateScore(520);
  }
  }
  else if(playerGuess > imgData[randomValue].imgDate + 25 && playerGuess < imgData[randomValue].imgDate + 30 || playerGuess < imgData[randomValue].imgDate -25 && playerGuess > imgData[randomValue].imgDate -30){
    if(playerGuess == imgData[randomValue].imgDate +26 || playerGuess == imgData[randomValue].imgDate -26){
        updateScore(480);
    }
    else if(playerGuess == imgData[randomValue].imgDate +27 || playerGuess == imgData[randomValue].imgDate -27){
    updateScore(460);
  }
    else if(playerGuess == imgData[randomValue].imgDate +28 || playerGuess == imgData[randomValue].imgDate -28){
    updateScore(440);
  }
    else if(playerGuess == imgData[randomValue].imgDate +29 || playerGuess == imgData[randomValue].imgDate -29){
    updateScore(420);
  }
  }
  else if(playerGuess > imgData[randomValue].imgDate + 30 && playerGuess < imgData[randomValue].imgDate + 35 || playerGuess < imgData[randomValue].imgDate -30 && playerGuess > imgData[randomValue].imgDate -35){
    if(playerGuess == imgData[randomValue].imgDate +31 || playerGuess == imgData[randomValue].imgDate -31){
        updateScore(380);
    }
    else if(playerGuess == imgData[randomValue].imgDate +32 || playerGuess == imgData[randomValue].imgDate -32){
    updateScore(360);
  }
    else if(playerGuess == imgData[randomValue].imgDate +33 || playerGuess == imgData[randomValue].imgDate -33){
    updateScore(340);
  }
    else if(playerGuess == imgData[randomValue].imgDate +34 || playerGuess == imgData[randomValue].imgDate -34){
    updateScore(320);
  }
  }
  else if(playerGuess > imgData[randomValue].imgDate + 35 && playerGuess < imgData[randomValue].imgDate + 40 || playerGuess < imgData[randomValue].imgDate -35 && playerGuess > imgData[randomValue].imgDate -40){
    if(playerGuess == imgData[randomValue].imgDate +36 || playerGuess == imgData[randomValue].imgDate -36){
        updateScore(280);
    }
    else if(playerGuess == imgData[randomValue].imgDate +37 || playerGuess == imgData[randomValue].imgDate -37){
    updateScore(260);
  }
    else if(playerGuess == imgData[randomValue].imgDate +38 || playerGuess == imgData[randomValue].imgDate -38){
    updateScore(240);
  }
    else if(playerGuess == imgData[randomValue].imgDate +39 || playerGuess == imgData[randomValue].imgDate -39){
    updateScore(220);
  }
  }
  else if(playerGuess > imgData[randomValue].imgDate + 40 && playerGuess < imgData[randomValue].imgDate + 45 || playerGuess < imgData[randomValue].imgDate -40 && playerGuess > imgData[randomValue].imgDate -45){
    if(playerGuess == imgData[randomValue].imgDate +41 || playerGuess == imgData[randomValue].imgDate -41){
      updateScore(180);
    }
    else if(playerGuess == imgData[randomValue].imgDate +42 || playerGuess == imgData[randomValue].imgDate -42){
    updateScore(160);
  }
    else if(playerGuess == imgData[randomValue].imgDate +43 || playerGuess == imgData[randomValue].imgDate -43){
    updateScore(140);
  }
    else if(playerGuess == imgData[randomValue].imgDate +44 || playerGuess == imgData[randomValue].imgDate -44){
    updateScore(120);
  }
  }
  else{
    updateScore(0);
  }
}




