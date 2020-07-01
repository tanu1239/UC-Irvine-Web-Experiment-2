/*
 * Requires:
 *     psiturk.js
 *     utils.js
 */

/*  USE IMAGES INSTEAD OF INSTRUCTION TXT BELOW
var instruct_text1 = ["<p class='begin'>Every time you choose to play a particular bandit, the payoff will " +
"be shown like this.</p><div class='image'> <img src='images/horizon1.png'><p class='begin'>Press any key.</p><p class='begin'>"]
var instruct_text2 = ["For example, in this case, the left bandit has been played and is paying" +
"out 77 points.</p><p class='begin'>Press any key.</p></div>"]
var instruct_text3 = ["<p>Each bandit tends ot pay out about the same amount of reward on" +
"average, but there is variability in the reward on any given play.</p><p>" +
"For example, the average reward of the bandit on the right might be 50" +
"points, but the first play we might see a reward of 52 points because of" +
"the variability. On the second play, we might get 56 points. If we open a" +
"third box on the right, we may get 45 points this time. And so on... such " +
"that if we were to play the right bandit 10 times in a row we might see" +
"these rewards.</p><p>" +
"Press any key.</p>"]
var instruct_text4 = ["<p>Both bandits will have the same kind of variability etc etc etc</p>"]
 */

// Initalize psiturk object
var psiTurk = new PsiTurk(uniqueId, adServerLoc, mode);

var mycondition = condition;  // these two variables are passed by the psiturk server process
var mycounterbalance = counterbalance;  // they tell you which condition you have been assigned to


// All HTML pages to be loaded
var pages = [
    "demographics.html",
];

/********************
 * HTML manipulation
 * All HTML files in the templates directory are requested
 * from the server when the PsiTurk object is created above. We
 * need code to get those pages from the PsiTurk object and
 * insert them into the document.
 *
 ********************/

var check_demo = function() {
    var demoNames = ["Gender", "Ethnicity", "Race"];
    var demoResponses = [];
    for (var j = 0, k = demoNames.length; j < k; j++) {
        var checkit = 0;
        var demoVal = document.getElementsByName(demoNames[j]);
        for (var i = 0, l = demoVal.length; i < l; i++) {
            if (demoVal[i].checked) {
                demoResponses[j] = demoVal[i].value;
                checkit++;
            }
        }
        if (checkit === 0) {
            alert("If you wish to participate, you must answer the demographic questions.'");
            result=true
            return false;
        } else {
            result=false
        }
    }
    var ageN=document.getElementById("Age").value
    if (ageN.length < 2){
        alert("Please enter your age, or N/A")
        result2=true;
    }else{
        demoResponses.push(ageN);
        jsPsych.data.addProperties({demographics: demoResponses});
        result2=false;
    }
    if (result === true || result2 === true) {
        return false;
    } else {
        return true;
    }
}


// specify the demographics file
var demographics = {
    type: 'external-html',
    url: "demographics.html",
    cont_btn: "submitDemo",
    check_fn: check_demo
}



/********************
 * EXPLORATION GAME*
 ********************/

/*
Welcome & Instruction Pages: USE IMAGES INSTEAD?

    var instructions = {
        type: "instructions",
        pages: [instruct_text1,instruct_text2,instruct_text3,instruct_text4],
        show_clickable_nav: true,
        button_label_next: label_next_button,
        allow_backward: true,
    };

*/



/*
roundInfo specifies the horizon, info positions and bandit means for each game.  */
var roundInfo = [
    ["1L1","1L2","1L3","1R4","1B5"],
    ["1L1","1L2","1R3","1L4","1B5"],
];

var trialInfo = []; // trialInfo holds the trial-by-trial info generated during a particular game.
var numTrials = null; // numTrials counts trials in a game, with free choice starting at 4
var experiment=[];


/* Stimulus HTML template for the choice screen */
var trialStimTemplate =
    "<div id='selected'>" +
    "<img src='static/images/pieSquare.png' alt='Pie Selection square'  id='pie_selection_square' onload='selectSquare()'> " +
    "<img src='static/images/autoSquare.png' alt='Auto Selection square'  id='auto_selection_square'> " +
    "</div>" +
    "<div id ='reward'>" +
    "<p class='blue_reward'> $blue_amt </p>" +
    "<p class='green_reward'> $green_amt </p>" +
    "<p class='red_reward'> $red_amt </p>" +
    "</div>" +
    "<div id='pie_charts'>"+
    "<img src='static/images/img_1' alt='Left Pie Chart' class='left_chart' >" +
    "<img src='static/images/img_2' alt='Right Pie Chart' class='right_chart'>" +
    "</div>"+
    "<div id='prompt'>" +
    "<p id='left_selection_prompt' style='left: 17%'> Press LEFT arrow to select. </p>" +
    "<p id='right_selection_prompt' style='left: 61%'> Press Right arrow to select. </p>" +
    "</div>";


/* Returns the stimulus HTML string for the choice screen with the numbers and XXs replaced */
function trialSetImages(img1, img2, redReward, greenReward, blueReward, stimTemplate) {
    var imgMap = {
        img_1: img1 + ".png",
        img_2: img2 + ".png",
        red_amt: redReward,
        green_amt: greenReward,
        blue_amt: blueReward,

    };
    return stimTemplate.replace(/img_1|img_2|blue_amt|green_amt|red_amt/gi, function(matched) {
        return imgMap[matched];
    });
}


function selectSquare(){
    if (select === 1){
        if (chosPie === 37) {
            document.getElementById('pie_selection_square').style.left = "190px";
            document.getElementById('pie_selection_square').style.display = "inline";
        } else if (chosPie === 39) {
            document.getElementById('pie_selection_square').style.left = "650px";
            document.getElementById('pie_selection_square').style.display = "inline";
        }
    } else if (select === 2) {
        if (chosRoom === 37) {
            document.getElementById('room_selection_square').style.left = "125px";
            document.getElementById('room_selection_square').style.display = "inline";
        } else if (chosRoom === 39) {
            document.getElementById('room_selection_square').style.left = "575px";
            document.getElementById('room_selection_square').style.display = "inline";
        }
    } else if (select === 0) {
        if (autoSelect === 37) {
            document.getElementById('auto_selection_square').style.left = "190px";
            document.getElementById('auto_selection_square').style.display = "inline";
            document.getElementById('left_selection_prompt').style.display = "inline";
        } else if (autoSelect === 39) {
            document.getElementById('auto_selection_square').style.left = "650px";
            document.getElementById('auto_selection_square').style.display = "inline";
            document.getElementById('right_selection_prompt').style.display = "inline";
        }
    } else if (select === 3) {
        document.getElementById('right_selection_prompt').style.display = "inline";
        document.getElementById('left_selection_prompt').style.display = "inline";
    }
}


/* Shows the choice in a room - 2 pie charts */
var showTrial = {
    type: "html-keyboard-response",
    choices: [37,39],
    data: {rewVal: null, rewCol: null},
    stimulus: function() {
        currentRound.push = trialInfo.shift();
        select = 3;
        if (chosRoom === 37) { // Left, Get the first two images
            if (currentRound[4][0] === 'a') {
                select = 0;
                autoSelect = autoList.shift();
            }
            room = trialSetImages(currentRound[0], currentRound[1], currentRound[17], currentRound[18], currentRound[19], trialStimTemplate);
            console.log("Showing Room Stim: ", room);
            return room;
        } else if (chosRoom === 39) { // Right, Get the last two images
            if (currentRound[4][1] === 'a') {
                select = 0;
                autoSelect = autoList.shift();
            }
            room = trialSetImages(currentRound[2], currentRound[3], currentRound[20], currentRound[21], currentRound[22], trialStimTemplate);
            console.log("Showing Room Stim: ", room);
            return room
        } else {
            return "<p>Error Occurred</p>"
        }
    },
    on_finish: function(data) {
        reward = determineReward();
        data.rewVal = reward.value;
        data.rewCol = reward.color;
        if (select === 0 && data.key_press !== autoSelect) {
            alert('Please select the indicated option during auto-play.');
            chosPie = autoSelect;
            select = 1;
        } else {
            chosPie = data.key_press;
            select = 1;
        }
        if (data.key_press === 37 && chosRoom === 37) {
            data.chosPie = [currentRound[0]];
        } else if (data.key_press === 39 && chosRoom === 37) {
            data.chosPie = [currentRound[1]];
        } else if (data.key_press === 37 && chosRoom === 39) {
            data.chosPie = [currentRound[2]];
        } else if (data.key_press === 39 && chosRoom === 39) {
            data.chosPie = [currentRound[3]];
        }
    }
};


var showSelect = {
    type: "html-keyboard-response",
    trial_duration: 700,
    choices: jsPsych.NO_KEYS,
    stimulus: function() {
        if (select === 1) {
            if (chosPie === 37 || chosPie === 39) {
                console.log("Showing Room Select: ", room);
                return room
            }
        } else if (select === 2) {
            if (chosRoom === 37 || chosRoom === 39) {
                return next;
            }
        } else {
            return "<p>Error Occurred</p>"
        }
    }
};

var fixation = {
    type: 'html-keyboard-response',
    stimulus: '<div style="font-size:60px;">+</div>',
    choices: jsPsych.NO_KEYS,
    trial_duration: 1000,
};


experiment.push(demographics, welcome, instructions);



for (let i=0; i<5; i++) {
    experiment.push(fixation, showTrial, showSelect);
}



/*******************
 * Run Task
 ******************/

jsPsych.init({
    //timeline: [instruction1, instruction2, instruction3, instructions4, showRound]
    timeline: experiment,
    on_finish: function() {
        alert("Experiment has finished.");
        let saveData;
        saveData = jsPsych.data.get().ignore('stimulus', 'trial_type', 'sav_this', 'trial_index', 'internal_node_id').filter({sav_this: 'keep'});
        saveData.localSave('csv','testdata.csv');
    }
});