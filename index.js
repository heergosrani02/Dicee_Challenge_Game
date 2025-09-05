var randomNumber1 = Math.random();
randomNumber1 = Math.floor((randomNumber1 * 6) + 1);

var randomNumber2 = Math.random();
randomNumber2 = Math.floor((randomNumber2 * 6) + 1);

var imageSource1 = "./images/dice" + randomNumber1 + ".png";
var image1 = document.querySelector(".img1").setAttribute("src", imageSource1);

var imageSource2 = "./images/dice" + randomNumber2 + ".png";
var image2 = document.querySelector(".img2").setAttribute("src", imageSource2);;


var head1 = document.querySelector("h1");

if(randomNumber1 > randomNumber2){
    head1.innerHTML = "<h1>🚩Player 1 Wins!</h1>" ;
}
else if (randomNumber1 < randomNumber2){
    head1.innerHTML = "<h1>Player 2 Wins!🚩</h1>" ;
}
else {
    head1.innerHTML = "<h1>Draw!</h1>" ;
}