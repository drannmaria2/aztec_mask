
const item_placement_config = {
      originalBackgroundSize: {width: 1920, height: 1080},    // size of background image (before scaling)
};

// The "options" object contains global properties (that don't change per screen) for the visual novel
const options = {
    autoPlayAudioOnNewScreen: false,
    completionURL: "../next_block/next_block.html", // URL to proceed to after the last screen
    title: "Inside the pyramid", // If this is present, a title page is show with this text.
    titleImage: "images/title_pyramid_inside.jpg",
    alt: "Tunnel in interior of pyramid" ,// Background image for title
         hasBackButton: true,
};

const screens = [
    // SCREEN 1
    {
    txt1: "How do we keep getting in these predicaments?",
      bg_img: "images/scene1.jpg",
        alt: "boy and girl wearing traditional Aztec clothes, inside a pyramid"

},      // SCREEN 2
    {
        txt1: "Well, Xitlali,first we touched the book that Mr. Gonzalez told us not to touch.... ",
        bg_img: "images/scene2.jpg",
    },
    // SCREEN 3
    {
        txt1: "Then, we found ourselves 800 years in the past and met some Aztec god-king ..",
        bg_img: "images/scene3.jpg",
    },
    {
        txt1: "I know, Jose, .. and we ended up running into this pyramid to escape some soldiers. Haven't you ever heard of a rhetorical question?",
        bg_img: "images/scene4.jpg",
    },
    {
        txt1: "The real question is, what do we do now? I found this codex that says solve this code to open the door.",
        bg_img: "images/scene5.png",
    },
    // SCREEN 4
    {
        txt1: "What should Jose and Xitlali do?",
        bg_img: "images/background_choice.jpg",
        decision: [
            {
                // Decision button 1
                choiceID: "back_out",
                 buttonTitle: "Go back outside past the soldiers.",
                buttonImage: "images/back_out.jpg",
                decisionURL: "../back_out/back_out.html"
            },
            {
                // Decision button 2
                choiceID: "go_on",
                buttonTitle: "Solve the codex to open the door.",
                buttonImage: "images/codex_choice.png",
                decisionURL: "../memory_numbers/memory_numbers.html"
            }

        ],
    }

];

export {
    item_placement_config,
    options,
    screens
};
