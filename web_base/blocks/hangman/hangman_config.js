const options = {
    completionURL: "../next_block/next_block.html",
    randomizeWords: "true",
};

const words = [
    {
        word: "indigenous",
        topic: "Word in social studies books",
        hint: "People native to a place"
    },
    {
        word: "continent",
        topic: "Word in social studies books",
        hint: "Europe is one"
    },
    {
        word: "historian",
        topic: "Word in social studies books",
        hint: "Person who studies history"
    },
    {
        word: "ancestor",
        topic: "Word in social studies books",
        hint: "Your grandmother is one"
    },
    {
        word: "immigrant",
        topic: "Word in social studies books",
        hint: "Person who moves to another country"
    },
    {
        word: "federal",
        topic: "Word in social studies books",
        hint: "Type of government"
    },
    {
        word: "census",
        topic: "Word in social studies books",
        hint: "U.S. has this every 10 years"
    },
    {
        word: "climate",
        topic: "Word in science books",
        hint: "The usual weather"
    },
    {
        word: "matter",
        topic: "Word in science books",
        hint: "Has mass, takes up space"
    },
    {
        word: "evaporation",
        topic: "Word in science books",
        hint: "Water in lake dries up because of this"
    },
    {
        word: "friction",
        topic: "Word in science books",
        hint: "When two surfaces rub against each other"
    },
    {
        word: "recycle",
        topic: "Word in science books",
        hint: "Use again"
    },
    {
        word: "bright",
        topic: "Synonym for intelligent",
        hint: "Also means, 'lots of light'"
    },
    {
        word: "sharp",
        topic: "Synonym for intelligent",
        hint: "Also means 'it can cut you'"
    },
    {
        word: "brilliant",
        topic: "Synonym for intelligent",
        hint: "Almost the same as 'bright'"
    },
    {
        word: "smart",
        topic: "Synonym for intelligent",
        hint: "Don't be a ---- alec"
    },
    {
        word: "wise",
        topic: "Synonym for intelligent",
        hint: "Three ___ men"
    },
];

const hangman = [
    {
        imagePath: "images/hangman-whole.png",
        altText: "hangman, no tries left",
    },
    {
        imagePath: "images/hangman-1.png",
        altText: "hangman, one try left",
    },
    {
        imagePath: "images/hangman-2.png",
        altText: "hangman, two tries left",
    },
    {
        imagePath: "images/hangman-3.png",
        altText: "hangman, three tries left",
    },
    {
        imagePath: "images/hangman-4.png",
        altText: "hangman, four tries left",
    },
    {
        imagePath: "images/hangman-5.png",
        altText: "hangman, five tries left",
    },
    {
        imagePath: "images/hangman-6.png",
        altText: "hangman, six tries left",
    },
    {
        imagePath: "images/hangman-7.png",
        altText: "hangman, seven tries left",
    },
    {
        imagePath: "images/hangman-8.png",
        altText: "hangman, eight tries left",
    },
    {
        imagePath: "images/hangman-9.png",
        altText: "hangman, nine tries left",
    },
];

export {options, words, hangman}