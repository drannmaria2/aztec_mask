import {shuffle, getShuffledArray} from "./shuffle.js";
import $ from "./jquery.module.js";
import * as dialog from "./dialog.js";
import SetConfig from "./set_config_class.js";
import * as audio from "./audio.js";
import {playAudioFile, setAudioFile} from "./audio.js";
let config ;
let cards_config ;
let options ;
let num_found ;
let setConfigHandler = new SetConfig();

function setConfig(config) {
    setConfigHandler.setConfig(config);
}
const playButton = document.getElementById("play" );
const container = document.getElementById('first_row');

// START GAME HERE
      function startGame() {

    const flashcards = [
        {
            front: { type: 'text', content: 'Question 1' },
            back: { type: 'text', content: 'Answer 1' }
        },
        {
            back: { type: 'image', content: './images/box_with_ice_cream.png' },
            front: { type: 'text', content: 'Answer 2' }
        },
        {
            back: { type: 'image', content: './images/box_robot.png' },
            front: { type: 'image', content: 'images/cake.jpg' }
        },
        // Add more flashcards as needed
    ];



    flashcards.forEach((card, index) => {
        const flashcard = document.createElement('div');
        flashcard.classList.add('flashcard');

        const flashcardInner = document.createElement('div');
        flashcardInner.classList.add('flashcard-inner');

        const flashcardFront = document.createElement('div');
        flashcardFront.classList.add('flashcard-front');
        if (card.front.type === 'text') {
            flashcardFront.innerText = card.front.content;
            flashcardFront.classList.add('bkg_color');
        } else if (card.front.type === 'image') {
            const img = document.createElement('img');
            img.src = card.front.content;
            img.alt = `Flashcard Front ${index + 1}`;
            img.classList.add('card-image');
            flashcardFront.appendChild(img);
        }

        const flashcardBack = document.createElement('div');
        flashcardBack.classList.add('flashcard-back');
        if (card.back.type === 'text') {
            flashcardBack.innerText = card.back.content;
            flashcardBack.classList.add('bkg_color');
        } else if (card.back.type === 'image') {
            const img = document.createElement('img');
            img.src = card.back.content;
            img.alt = `Flashcard Back ${index + 1}`;
            img.classList.add('card-image');
            flashcardBack.appendChild(img);
        }
        flashcardInner.appendChild(flashcardFront);
        flashcardInner.appendChild(flashcardBack);
        flashcard.appendChild(flashcardInner);
        container.appendChild(flashcard);

        flashcard.addEventListener('click', () => {
            flashcard.classList.toggle('flipped');
        });
    });
}

// END START GAME
$(async () => {
    config = await setConfigHandler.getConfigAsync();
    options = config.options ;
    cards_config = config.cards_config ;
    const instructDiv = document.getElementById("instructionsText");
    instructDiv.innerHTML = config.options.instructionsPage1 ;
        num_found = options.numFound;


    $("#play").on("click", ()=>{
        document.getElementById("instructions1").remove();
        startGame() ;
    });
})
export {setConfig};