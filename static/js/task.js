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
    for (var j = 0; j < demoNames.length; j++) {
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


// Global variables:
var roundInfo = [  // roundInfo matrix specifies the horizon, info positions and bandit means for each game.
    ["1L1","1L2","1L3","1R4","1B5"],
    ["1L1","1L2","1R3","1L4","1B5"],
];
var currentRound = []; // currentRound holds the round specs during a particular round.
var trialInfo = []; // trialInfo holds the info for all trials generated during a particular game.
var numTrials = null; // numTrials counts trials in a game, with free choice starting at 4
var experiment=[];
var chosBandit = null;
var select = null;
var reward = null;
var avail = [0, 0, 0, 1];


/* Stimulus HTML template for the choice screen: USE TABLE FOR TRIAL INFO*/
var trialStimTemplate =
    "<div>" +
    "<img src='static/images/selectSquare.png' alt='Selection square'  id='selection_square' onload='setDisplay()'> " +
    "</div>" +
    "<table id='table1'>" +
    "<tr>" +
    "<td> </td>" +
    "</tr>" +
    "</table>" +
    "<table id='table2'>" +
    "<tr>" +
    "<td> </td>" +
    "</tr>" +
    "</table>" +
    "<div id='prompt'>" +
    "<p id='left_selection_prompt' style='left: 17%'> Press LEFT arrow to select. </p>" +
    "<p id='right_selection_prompt' style='left: 61%'> Press Right arrow to select. </p>" +
    "</div>";

function setDisplay() {
    if (select === 0) {
        // change color of available cell(s)
        if (numTrials<=3) {
            if ((currentRound[0] == 1 && avail[numTrials] == 0) || (currentRound[0] == 2 && avail[numTrials] == 1)) {
                document.getElementById("table1").rows[trialInfo.length].cells[0].bgColor = "green";
                document.getElementById("table2").rows[trialInfo.length].cells[0].innerHTML = "XX";
            } else if ((currentRound[0] == 2 && avail[numTrials] == 1) || (currentRound[0] == 1 && avail[numTrials] == 0)) {
                document.getElementById("table2").rows[trialInfo.length].cells[0].bgColor = "green";
                document.getElementById("table1").rows[trialInfo.length].cells[0].innerHTML = "XX";
            }
        } else if (numTrials>3) {
            document.getElementById("table1").rows[trialInfo.length].cells[0].bgColor = "green";
            document.getElementById("table2").rows[trialInfo.length].cells[0].bgColor = "green";        }
    } else if (select === 1) {
        // show selection square
        // Get coordidnates from selection side (x-axis) + y*numTrials (y-axis)
        if (chosBandit === 37) {
            document.getElementById('selection_square').style.left = "190px";
            document.getElementById('selection_square').style.top = "190px"; // change to y-variable
            document.getElementById('selection_square').style.display = "inline";
        } else if (chosBandit === 39) {
            document.getElementById('selection_square').style.left = "650px";
            document.getElementById('selection_square').style.top = "190px"; // change to y-variable
            document.getElementById('selection_square').style.display = "inline";
        }
    } else if (select === 2) {
    // display reward info and print table-specific txt strings reflecting XXs or $ amount in trialInfo
        if (chosBandit === 37) {
            document.getElementById("table1").rows[trialInfo.length].cells[0].innerHTML = reward;
            document.getElementById("table2").rows[trialInfo.length].cells[0].innerHTML = "XX";
            trialInfo[numTrials].push=[reward, "XX"];
        } else if (chosBandit === 39) {
            document.getElementById("table2").rows[trialInfo.length].cells[0].innerHTML = reward;
            document.getElementById("table1").rows[trialInfo.length].cells[0].innerHTML = "XX";
            trialInfo[numTrials].push=["XX", reward];
        }
    }
    // display previous rewards and XXs
    for (var i = 0; i < trialInfo.length-1; i++) {
        document.getElementById("table1").rows[i].cell[0].innerHTML = trialInfo[i][1];
        document.getElementById("table2").rows[i].cell[0].innerHTML = trialInfo[i][2];
    }
}


function determineReward() {
    let distU;
    if (chosBandit === 37) {
        distU = roundInfo[1];
    } else if (chosBandit === 39) {
        distU = roundInfo[2];
    }
    let reward = 10; // draw value from normal distribution with mean U and a fixed variance.
    return {reward};
}


var fixation = {
    type: 'html-keyboard-response',
    stimulus: '<div style="font-size:60px;">+</div>',
    choices: jsPsych.NO_KEYS,
    trial_duration: 1000,
};

var nxtRound = {
    type: 'html-keyboard-response',
    stimulus: '<div style="font-size:35px;">Wait for the next gambling round to begin</div>',
    choices: jsPsych.NO_KEYS,
    trial_duration: 1000,
    on_finish: function() {
        avail = jsPsych.randomization.shuffle(avail);
        currentRound=roundInfo.shift();
        numTrials=0;
        trialInfo=[];
        numCells=currentRound[0];
        for (let t=0; t<numCells; t++) {
           var row = document.getElementById("Bandit_1").insertRow(Bandit_1.length);
           row.id = "tr1";
           row.insertCell(0);
           var row = document.getElementById("Bandit_2").insertRow(Bandit_2.length);
           row.id = "tr2";
           row.insertCell(0);
        }
    }
};

/* Shows the choice in a room - 2 pie charts */
var showTrial = {
    type: "html-keyboard-response",
    choices: [37,39],
    data: {rewVal: null, rewCol: null},
    stimulus: function() {
        // specify trialInfo: available slots,
        trialInfo[numTrials].push = currentRound;
        numTrials++;
        select = 0;
        return trialStimTemplate
    },
    on_finish: function(data) {
        reward = determineReward();
        data.rewVal = reward.value;
        chosBandit = data.key_press;
    }
};

var showSelect = {
    type: "html-keyboard-response",
    trial_duration: 700,
    choices: jsPsych.NO_KEYS,
    stimulus: function() {
        select = 1;
        return trialStimTemplate
    }
};

var showReward = {
    type: "html-keyboard-response",
    trial_duration: 700,
    choices: jsPsych.NO_KEYS,
    stimulus: function() {
        select = 2;
        return trialStimTemplate
    }
};


//experiment.push(demographics, welcome, instructions);

//for (let i=0; i<roundInfo.length; i++) {
for (let i=0; i<2; i++) {
    experiment.push(nxtRound)
    // for (let j=0; j<5; j++) {
    for (let j=0; j<roundInfo[i][2]; j++) {
        experiment.push(fixation, showTrial, showSelect, showReward);
    }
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