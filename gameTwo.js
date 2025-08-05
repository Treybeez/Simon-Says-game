var gamePattern = [];
var buttonColors = ["red", "blue", "green", "yellow"];
var userClickedPattern = [];
var levelNumber = gamePattern.length;
var easyMode = false;

//animations
function makeSound(color) {
    switch (color) {
        case "green":
            sound = new Audio('./sounds/green.mp3').play();
            break;
        case "red":
            sound = new Audio('./sounds/red.mp3').play();
            break;
        case "yellow":
            sound = new Audio('./sounds/yellow.mp3').play();
            break;
        case "blue":
            sound = new Audio('./sounds/blue.mp3').play();
            break;
    }   
};
function animateButton(color) {
    $("#" + color)
        .fadeOut(100)
        .fadeIn(100)
        .fadeOut(100)
        .fadeIn(100);

    makeSound(color);
}

// user clicked

$(".slice").click(function () {
    var button = $(this);
    var color = button.attr("id");

    userClickedPattern.push(color);
    
    //animation
    button.addClass("pressed");

    setTimeout(function () {
        button.removeClass("pressed");
    }, 100);

    makeSound(color);

    //game play
    checkAnswer();
});

$(".buttonHeader button").click(function(){
    var headerButton = $(this);
    $(headerButton).addClass("pressed");
    setTimeout(function(){
        $(headerButton).removeClass("pressed")
}, 100);
    
})

//game play
function checkAnswer() {
    //user failed
    for (i = 0; i < userClickedPattern.length; i++) {
        if (userClickedPattern[i] !== gamePattern[i]) {
            $("*").addClass("game-over");
         setTimeout(function () {
            $("*").removeClass("game-over");
            }, 200);
         $("h1").text(" Game Over!");
         sound = new Audio("./sounds/game-over.mp3").play();
        startOver();
        }
    }

    // user success
    if (userClickedPattern.length === gamePattern.length) {
        setTimeout(function() {
            nextSequence(); 
        }, 1000);
    }
}

function nextSequence() {
   
    userClickedPattern = [];

    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    levelNumber++;
    $("h1").text("Level " + levelNumber);

    if (easyMode) {

        playFullPattern();

    } else {
        animateButton(randomChosenColor);
    }
};
function playFullPattern() {
    var delay = 500;

    for (let i = 0; i < gamePattern.length; i++) {
        setTimeout(function () {
            animateButton(gamePattern[i]);
        }, delay * i);
    }
}
//game start
$("#hard-button").click(function () {
    if (gamePattern.length === 0) {
        nextSequence();
    }
});
$("#easy-button").click(function () {
    easyMode = true;
    if (gamePattern.length === 0) {
        nextSequence();
    }
});
//game over
$("#reset-button").click(function(){
     levelNumber = 0;
     gamePattern = [];
     userClickedPattern= [];
     nextSequence();
})