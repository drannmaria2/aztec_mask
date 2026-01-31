const item_placement_config = {
    originalBackgroundSize: {width: 1024, height: 576},    // size of background image (before scaling)
};

// The "options" object contains global properties (that don't change per screen) for the visual novel
const options = {
    autoPlayAudioOnNewScreen: false,
    completionURL: "../next_block/next_block.html", // URL to proceed to after the last screen

    // If you want a title page, at least one of the following two keys, title and titleImage, must be present in options.
    // If both are missing, the first page in "screens" will be the first thing shown.
    title: "My visual novel", // This text will be shown superimposed over "titleImage. If "title" is not present, only the image will be shown.
    titleImage: "images/screen1.jpg", // Background image for title
    hasBackButton: true
};

const screens = [
    {
        txt1: "the first screen", // Include ONE or TWO lines of text.
        audio1: "audio/scr1_eng.m4a",
        bg_img: "images/screen2.jpg"
    },
    {
        txt1: "the second screen",
        bg_img: "images/screen4.jpg",
        audio1: "audio/scr2_eng.m4a",
    },
    {
        txt1: "the third screen",
        bg_img: "images/screen3.jpg",
        audio1: "audio/scr3_eng.m4a",
    }
];

export {
    item_placement_config,
    options,
    screens
};
