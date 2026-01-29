import $ from "../../_base/js/jquery.module.js";
import {getMathProblemGenerator} from "../../_base/js/math_operation_problems.js";

/* PAGE OPTIONS TO BE SET IN CONFIG FILE */
const options = {
    num_problems  : 5 ,  // Number of problems to show ;
    backgroundImage: "images/background.png",
    initialQuestion: "<em>To grow your garden, click on the correct answer.</em>",
    wrong_img: "images/dead_plant.png",
    wrong_img_alt: "dead plant" ,
    completionURL: "../level_up_ag/level_up.html",
};


const problems = [
    {
        problem: "The Three Sisters system of farming included: <br/>",
        choices:
            [
                "corn, beans and potatoes",
                "rice, tomatoes and corn",
                "corn, beans and squash",
                "hay, wheat and apples"
            ],
        right_answer: "C"
    },
    {
        problem: "The Three Sisters method was used by: <br/>",
        choices:
           ["Hidatsa, Seneca, Iroquois and other tribes" ,
           "All Indigenous people" ,
           "only the Hidatsa",
           "Aztecs, Hopi and Hidatsa"] ,
        right_answer: "A"
    },
    {
        problem: "Buffalo Bird Woman was a famous: <br/>",
        choices:
            ["Lakota warrior" ,
                "Hidatsa gardener" ,
                "Hopi leader",
                "Mandan chief's mother"] ,
        right_answer: "B"
    },
    {
        problem: "All Indigenous farmers: <br/>",
        choices:
            ["grew the same corn" ,
                "saved the best seeds for next season" ,
                "used the same methods",
                "planted sunflowers"] ,
        right_answer: "B"
    },
    {
        problem: "Crop yield is how much: <br/>",
        choices:
            ["fertilizer is used" ,
                "is produced per specific amount of land" ,
                "money a farmer makes",
                "corn is grown in a year"] ,
        right_answer: "B"
    },


]
const sources =
    [
        ["corn stalk with beans growing up it and pumpkin at bottom","images/plants2.png","audio/grow.mp3"],
        ["corn stalk with beans growing up it and pumpkin at bottom","images/plants2.png","audio/grow.mp3"],
        ["corn stalk with beans growing up it and pumpkin at bottom","images/plants2.png","audio/grow.mp3"],
        ["corn stalk with beans growing up it and pumpkin at bottom","images/plants.png","audio/grow.mp3"],
        ["corn stalk with beans growing up it and pumpkin at bottom","images/plants.png","audio/grow.mp3"],
    ];

export {options, problems, sources};