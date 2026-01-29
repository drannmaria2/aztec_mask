import $ from "./jquery.module.js";
import * as audio from "./audio.js";
import {pause, setAudioFile} from "./audio.js";
import SetConfig from "./set_config_class.js";


let setConfigHandler = new SetConfig();


function setConfig(config) {
    setConfigHandler.setConfig(config);
}
document.getElementById('mathform').addEventListener('submit', function(e) {
    e.preventDefault();
});
document.getElementById('formx').addEventListener('submit', function(e) {
    e.preventDefault();
});

$(async function () {
    let next = 0;
    let config = await setConfigHandler.configPromise;
    let options = config.options;
    let problems = config.problems ;

    const firstN = document.getElementById('firstN');

    /* THINGS TO BE SET IN CONFIG FILE */
    let $wrapper = $("#wrapper");
    $wrapper.css("backgroundImage", `url(${options.backgroundImage})`);
    $("#message1").html(config.options.initialQuestion);
    const wrongImg = document.getElementById('wrong_img');
    wrongImg.src = options.wrong_img;
    wrongImg.alt = options.wrong_img_alt;



    let num_problems = options.num_problems;  // Number of problems to show ;
    let completionURL;



    /* End of config file things   */

    let answers = 0;
    let rightAnswer;
    let pet = document.getElementById("pet");
    let numwrong = 0; // Really only needed if writing to a database;


// Messages shown when you get an answer correct ;
    const sources = config.sources;

    // SECTION TO CREATE PROBLEMS ;
    function getProb() {
        document.querySelectorAll('.hide_next').forEach(el => el.classList.add('d-none'));
        let problemData = problems[next] ;
        let html = `<p>${problemData.problem}</p>`;
        const letters = ['A', 'B', 'C', 'D'];

            problemData.choices.forEach((choice, index) => {
                html += `
            <label>
              <input type="radio" name="answer" value="${letters[index]}">
              ${letters[index]}. ${choice}
            </label><br/>
          `;
            });

        firstN.innerHTML = html;
        rightAnswer = problemData.right_answer;
        $('#mathform').removeClass("d-none");
        pause();
        setupAnswerListener();
    }



    function playGame() {
        $('#mathform').addClass("d-none");
        $("#formx_container").removeClass('d-none');
        if (answers > 0) {
            $("#next").removeClass('d-none');
        } else if (answers === 0) {
            $("#dogname").focus();
        }
        if (sources[answers][2].length > 0) {
            audio.playAudioFile(sources[answers][2]);
        }

    }
    // CLICKING ON THE ANSWER BUTTON EXECUTES THE ANSWERIT FUNCTION ;
    function setupAnswerListener() {
        document.querySelectorAll('input[name="answer"]').forEach(radio => {
            radio.addEventListener('click', function () {
                if (this.value === rightAnswer) {
                        $('#mathform').addClass("d-none");
                        if (answers === 0){
                            document.querySelector('.bottom-row').style.backgroundImage = 'url("images/sign_back.png")';
                        }
                        else {
                            const colId = `#col${answers}`;
                            const imgHTML = `<img src="${sources[answers][1]}" alt="${sources[answers][0]}" />`;
                            $(colId).html(imgHTML);
                        }

                        $("#formx_container").removeClass('d-none');
                    setAudioFile("../../audio/correct.wav") ;
                    audio.play(true) ;
                        playGame();
                }
                else {
                    $("#rightAnswer").text(rightAnswer);
                    $("#theirAnswer").text(this.value);
                    $('#mathform').addClass("d-none");
                    numwrong++;
                    setAudioFile("../../audio/incorrect.wav") ;
                    audio.play(true) ;
                    $('#wrong').removeClass("d-none");
                    setTimeout(function () {
                        $('#wrong').addClass("d-none");
                        getProb();
                    }, 3000);
                }
            });
        });
    }

    //  ADDS event to name me button ;
    $("#buttonh").on("click", function () {
        //BlurActiveElement();
        $("#formx_container").addClass('d-none');
        const dogName = $("#dogname").val();
        $("#name_of_thing").text(dogName);
        $(".pet_name").remove();

        answers++;
        next++ ;
        getProb();
    });

    // GETS A PROBLEM WHEN THEY CLICK ON THE NEXT BUTTON
    $("#next").on("click", function () {
        answers++;
        next++ ;
        if (answers !== num_problems) {
            getProb();
        } else {
            window.location.href = options.completionURL;
        }

    });

    // SHOWS A PROBLEM ;
    getProb();
    setupAnswerListener();

    /* SECTION TO SCORE MATH PROBLEMS  */


});

export {setConfig};