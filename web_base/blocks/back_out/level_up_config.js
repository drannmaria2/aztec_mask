/*
   Add the image for the level up screen here.
   Include a title if the title is not part of the image.
   Add the url to where the game goes after this level
 */

const options = {

    bkImage: "images/level_up.jpg", //NOTE THAT YOU NEED TO USE blocks/splash/images/ if it is in this folder ;
    bkImageAlt: "lake at edge of woods",
    titleText: "<h1 class='display-1'>Level up!</h1>", // Enter text or html here ;
    titleColor: "", // Enter title color here ;
    level_up_sound: "../../audio/splash.mp3",
    completionURL: "../next_block/next_block.html", // URL to proceed to after continue button is clicked.
};
export {
    options
};