/*
   Add the image for the level up screen here.
   Include a title if the title is not part of the image.
   Add the url to where the game goes after this level
 */

const options = {

    bkImage: "images/aztec_fighting_tribe.jpg", //NOTE THAT YOU NEED TO USE blocks/splash/images/ if it is in this folder ;
    bkImageAlt: "Aztec soldiers fighting with soldiers from another tribe",
    titleText: "<h1>Oh, no! The Aztecs are fighting another tribe and you're right in the middle.</h1>", // Enter text or html here ;
    titleColor: "", // Enter title color here ;
    level_up_sound: "../../audio/crowd.mp3",
    completionURL: "../next_block/next_block.html", // URL to proceed to after continue button is clicked.
};
export {
    options
};