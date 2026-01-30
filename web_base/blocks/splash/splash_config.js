/*
   Add the image for the splash screen here.
   Include a title if the title is not part of the image.
   Add the url to where the game goes after the splash screen
 */

const options = {
    completionURL: "blocks/video_page_bilingual/video_page_b.html", // URL to proceed to after the last screen
    bkImage: "blocks/splash/images/splash.jpg", //NOTE THAT YOU NEED TO USE blocks/splash/images/ if it is in this folder ;
    bkImageAlt: "Aztec soldier in eagle mask in front of a pyramid, with title Masks of the Aztecs",
    titleText: "",
    // FOR TITLE AS AN IMAGE, include image tag in quotes above,
    titleColor: "", // Enter title color here if color other than black is desired ;
    level_up_sound: "blocks/game_theme/theme/audio/ominous.mp3"
};

export {
    options
};