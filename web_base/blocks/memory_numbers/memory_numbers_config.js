const options = {
    instructionsPage1: "<h3>Click on a card and then click on its match. Find them all in 60 seconds to open the dooer.</h3>" ,
    completionURL: "../next_block/next_block.html",
    timeLimitInSeconds: 60,
    backgroundImage: "images/bark-bg.jpg", // Optional. This image will be the background of the screen if provided;
    backgroundSound: "audio/one_minute_sound.mp3",
    cardBackImage: "images/mask-2.png",
    successText: "You win!"
};

/*
    OPERATOR CAN BE / FOR DIVIDE , * FOR MULTIPLY, + FOR ADDITION OR - FOR SUBTRACTION
 */
const mathProblems = {
    problems: {operator:"/", minValue1:16, maxValue1: 500, minValue2:4, maxValue2:50, displayOperator: "/"}
}

export {options, mathProblems};