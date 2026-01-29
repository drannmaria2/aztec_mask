import { getShuffledArray } from "./shuffle.js";
import $ from "./jquery.module.js";
import * as dialog from "./dialog.js";
import SetConfig from "./set_config_class.js";
import * as audio from "./audio.js";
import { playAudioFile } from "./audio.js";

let setConfigHandler = new SetConfig();

function setConfig(config) {
    setConfigHandler.setConfig(config);
}

let config;
let options;
let cards_config;
let reserveCards = [];
let clicks = 0; // Counter for the number of clicks.

function createCardDiv(card, index) {
    let data_front;
    const back_html = `<img src='${card.back.image}' alt='${card.back.alt}' class='back-img'>`;
    if ("image" in card.front) {
        data_front = `<img src='${card.front.image}' class='card-image' alt='${card.front.alt}'>`;
    } else if ("text" in card.front) {
        data_front = `<p class='card-text'>${card.front.text}</p>`;
    }
    if ("card_front1_caption" in card) {
        data_front += `<div class='card-caption'>${card.card_front1_caption}</div>`;
    }
    const div_html = `<div class="card-div cards" id="card${index}" data-front="${data_front}">${back_html}</div>`;
    const $div = $(div_html);
    $div.data('cardObject', card);
    return $div;
}

function updateCardDiv($div, newCard) {
    let data_front;
    const back_html = `<img src='${newCard.back.image}' alt='${newCard.back.alt}' class='back-img'>`;
    if ("image" in newCard.front) {
        data_front = `<img src='${newCard.front.image}' class='card-image' alt='${newCard.front.alt}'>`;
    } else if ("text" in newCard.front) {
        data_front = `<p class='card-text'>${newCard.front.text}</p>`;
    }
    if ("card_front1_caption" in newCard) {
        data_front += `<div class='card-caption'>${newCard.card_front1_caption}</div>`;
    }

    $div.html(back_html);
    $div.data('front', data_front);
    $div.data('cardObject', newCard);
    $div.addClass('cards');
}


function startGame() {
    // Reset state for each new game
    clicks = 0;
    reserveCards = [];

    let allCards = getShuffledArray(cards_config.card_array);
    const numToDisplay = options.numberToDisplay || allCards.length;
    const totalCards = options.totalCards || 0;

    if (options.randomizeCards) {
        const distinguishedIndex = allCards.findIndex(c => "distinguishedItem" in c);
        if (distinguishedIndex >= numToDisplay) {
            [allCards[0], allCards[distinguishedIndex]] = [allCards[distinguishedIndex], allCards[0]];
        }
    }

    const initialCards = allCards.slice(0, numToDisplay);

    if (totalCards > numToDisplay) {
        reserveCards = allCards.slice(numToDisplay); // Reserve all remaining cards
    }

    const cardDivs = initialCards.map((card, i) => createCardDiv(card, i));

    if ("absolutePosition" in options) {
        cardDivs.forEach($div => {
            const card = $div.data('cardObject');
            const css = { ...card?.position, position: "absolute" };
            $div.css(css);
            $("#layer1").append($div);
        });
        $(".card-div").css(options.absolutePosition);
    } else {
        cardDivs.forEach($div => $("#first_row").append($div));
    }

    $(".cards").on("click", async function() {
        if (!$(this).hasClass('cards')) return;

        clicks++;

        const $clickedCardDiv = $(this);
        const card = $clickedCardDiv.data('cardObject');

        $clickedCardDiv.html($clickedCardDiv.data('front'));
        if ("clickSound" in card) audio.playAudioFile(card.clickSound);

        $clickedCardDiv.removeClass('cards');

        if ("clickMessage" in card) await dialog.showDialogAsync(card.clickMessage);

        const totalCardsInOptions = options.totalCards || 0;
        const numToDisplayInOptions = options.numberToDisplay || 0;

        const shouldReplace = totalCardsInOptions > numToDisplayInOptions;

        const willBeReplaced = shouldReplace && reserveCards.length > 0;

        // If a card won't be replaced, set a timer to remove it after 30 seconds.
        if (!willBeReplaced) {
            const timeInMs = options.timeToRemove || 0 ;
            setTimeout(() => {
                $(this).remove();
            }, timeInMs);
        }

        // If the card is meant to be replaced, do it now.
        if (willBeReplaced) {
            const newCard = reserveCards.shift();
            updateCardDiv($clickedCardDiv, newCard);
        }

        // Check for game completion based on the total number of clicks.
        if (clicks >= totalCardsInOptions && options.completionURL) {
            window.location.href = options.completionURL;
        }
    });
}

$(async () => {
    config = await setConfigHandler.getConfigAsync();
    options = config.options;
    cards_config = config.cards_config;
    if (options.bkImage) {
        const layer1 = document.getElementById('layer1');
        layer1.style.backgroundColor = 'transparent';
        $("#wrapper").css('background-image', `url(${options.bkImage})`);
        if(options.bkImageAlt) {
            $("#wrapper").prepend(`<span role="img" aria-label="${options.bkImageAlt}"></span>`);
        }
    }
    const instructDiv = document.getElementById("instructionsText");
    instructDiv.innerHTML = config.options.instructionsPage1;

    $("#play").on("click", () => {
        const instructions = document.querySelector("#instructions1");
        instructions.remove();
        startGame();
    });
});

export { setConfig };