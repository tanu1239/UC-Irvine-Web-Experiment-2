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
var roundInfo = [  // roundInfo matrix specifies the low info position (table1 (1), table2 (2), or neither (3) is low info),
// horizon (5 or 10 trials) and bandit means (for table1 and table2) for each game. The low info table always has the lower
// mean reward.
    [1, 5, 2, 5],
    [2, 10, 2, 5],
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
    "<table id='table1'>" +
    "<tr id='tr1'>" +
    "<td> </td>" +
    "</tr>" +
    "</table>" +
    "<table id='table2'>" +
    "<tr id='tr2'>" +
    "<td> </td>" +
    "</tr>" +
    "</table>" +
    "<div>" +
    "<img src='static/images/blank.png' alt='blank'  id='blank' onload='setDisplay()'> " +
    "</div>" +
    "<div id='prompt'>" +
    "<p id='left_selection_prompt' style='left: 17%'> Press LEFT arrow to select. </p>" +
    "<p id='right_selection_prompt' style='left: 61%'> Press Right arrow to select. </p>" +
    "</div>";

function setDisplay() {
    for (let t=0; t<numCells-1; t++) {
        var row = document.getElementById("table1").insertRow(table1.length);
        row.id = "tr1";
        row.insertCell(0);
        var row = document.getElementById("table2").insertRow(table2.length);
        row.id = "tr2";
        row.insertCell(0);
    }
    if (select === 0 || select === 1) {
        // change color of available cell(s)
        if (numTrials<=4) {
            if ((currentRound[0] == 1 && avail[numTrials] == 0) || (currentRound[0] == 2 && avail[numTrials] == 1)) {
                document.getElementById("table1").rows[trialInfo.length].cells[0].bgColor = "green";
                document.getElementById("table2").rows[trialInfo.length].cells[0].innerHTML = "XX";
                document.getElementById('left_selection_prompt').style.display = "inline";
            } else if ((currentRound[0] == 2 && avail[numTrials] == 1) || (currentRound[0] == 1 && avail[numTrials] == 0)) {
                document.getElementById("table2").rows[trialInfo.length].cells[0].bgColor = "green";
                document.getElementById("table1").rows[trialInfo.length].cells[0].innerHTML = "XX";
                document.getElementById('right_selection_prompt').style.display = "inline";
            }
        } else if (numTrials>4) {
            document.getElementById("table1").rows[trialInfo.length].cells[0].bgColor = "green";
            document.getElementById("table2").rows[trialInfo.length].cells[0].bgColor = "green";
            document.getElementById('right_selection_prompt').style.display = "inline";
            document.getElementById('left_selection_prompt').style.display = "inline";
        }
        if (select === 1) {
            // show selection square
            // Get coordidnates from selection side (x-axis) + y*numTrials (y-axis)
            if (chosBandit === 37) {
                document.getElementById("table1").rows[trialInfo.length].cells[0].bgColor = "yellow";
            } else if (chosBandit === 39) {
                document.getElementById("table2").rows[trialInfo.length].cells[0].bgColor = "yellow";
            }
        }
    } else if (select === 2) {
    // display reward info and print table-specific txt strings reflecting XXs or $ amount in trialInfo
        if (chosBandit === 37) {
            document.getElementById("table1").rows[trialInfo.length].cells[0].innerHTML = reward;
            document.getElementById("table2").rows[trialInfo.length].cells[0].innerHTML = "XX";
            trialInfo[numTrials-1].push=[reward, "XX"];
        } else if (chosBandit === 39) {
            document.getElementById("table2").rows[trialInfo.length].cells[0].innerHTML = reward;
            document.getElementById("table1").rows[trialInfo.length].cells[0].innerHTML = "XX";
            trialInfo[numTrials-1].push=["XX", reward];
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
        distU = roundInfo[2];
    } else if (chosBandit === 39) {
        distU = roundInfo[3];
    }
    reward = 10; // draw value from normal distribution with mean U and a fixed variance.
    return reward;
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
        // avail = jsPsych.randomization.shuffle(avail);
        currentRound=roundInfo.shift();
        numTrials=0;
        trialInfo=[];
        numCells=currentRound[1];
    }
};

/* Shows the choice in a room - 2 pie charts */
var showTrial = {
    type: "html-keyboard-response",
    choices: [37,39],
    data: {rewVal: null},
    stimulus: function() {
        // specify trialInfo: available slots,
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
    trial_duration: 200,
    choices: jsPsych.NO_KEYS,
    stimulus: function() {
        select = 1;
        return trialStimTemplate
    }
};

var showReward = {
    type: "html-keyboard-response",
    trial_duration: 1000,
    choices: jsPsych.NO_KEYS,
    stimulus: function() {
        select = 2;
        return trialStimTemplate
    }
};


//experiment.push(demographics, instructions);

//for (let i=0; i<roundInfo.length; i++) {
for (let i=0; i<2; i++) {
    experiment.push(nxtRound)
    // for (let j=0; j<5; j++) {
    for (let j=0; j<roundInfo[i][1]; j++) {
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