// The collect objects block is a game in which the player guides a vehicle such as a tractor
// over a field strewn with items that are either rewards or obstacles.
//
// The player starts with a certain number of health points. Every time the player hits an obstacle,
// a health point is subtracted.
//
// The goal of the game is to clear the screen of reward objects without running out of health points.

const options = {
    backgroundImage: {
        src: "images/grass_background.jpg",
        alt: "grass background"
    },
    winGameImage: {
        src: "images/rabbit_and_tree.jpg",
        alt: "rabbit and tree"
    }, // OPTIONAL - image shown when game is won ;
    loseGameImage: {
        src: "images/rabbits_snares_bkg.jpg",
        alt: "snares"
    }, // OPTIONAL - image shown when game is lost ;
    completionURL: "../next_block/next_block.html",
    incorrectURL: "../next_block/incorrect.html", // URL to proceed to if not all items are answered correctly ,
    successText: "Great job! You win!",
    goodSound: "audio/ping.mp3", // Change if you want a different sound when they collect the object ,
    badSound: "audio/wrong_buzzer_sound.mp3" // Change if you want a different sound when they hit an obstacle
};

const mathProblem  = {
    operator: "*",  // Valid operations are +, -, *, /
    minValue: 2,    // Could also specify as minValue1, maxValue1, minValue2, maxValue2
    maxValue: 12,   // if you want to specify bounds for each side separately
};


const displayItems = [

    {
        itemID: "rabbit",
        itemImage: "images/rabbit_fat.gif",
        itemType: "correct",
        itemAltText: "rabbit"
    },
    {
        itemID: "snare",
        itemImage: "images/snare.png",
        itemType: "wrong" ,
        itemAltText: "snare"
    },
];


export {options, mathProblem, displayItems};