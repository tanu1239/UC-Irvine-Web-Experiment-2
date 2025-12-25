var experiment = [];

// All HTML pages to be loaded
var pages = [
    "demographics.html",
    "ELS.html",
    "pss.html",
    "instruct-1.html",
    "instruct-2.html",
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
        function save() {
            localStorage.setItem('demoResponses', JSON.stringify(demoResponses));
        }
        function load() {
            score = JSON.parse(localStorage.getItem('demoResponses'));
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

var check_PSS = function() {
    var pssNames = ["1","2","3","4","5","6","7","8","9","10"];
    var pssResponses = [];
    let result;
    for (var j = 0; j < pssNames.length; j++) {
        var checkit = 0;
        var pssVal = document.getElementsByName(pssNames[j]);
        for (var i = 0; i < pssVal.length; i++) {
            if (pssVal[i].checked) {
                pssResponses[j] = pssVal[i].value; //
                checkit++;
            }
        }
        if (checkit === 0) {
            alert("Please answer all of the questions on this page to complete the study.");
            result = true;
            return false;
        } else {
            result = false
        }
    }
    if (result === true) {
        return false;
    } else {
        jsPsych.data.addProperties({pssResp: pssResponses});
        return true;
    }
};


var check_ELS = function() {
    var elsNames = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17"];
    var ageIDs = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17"];
    var elsResponses = [];
    var elsAges = [];
    let result;
    for (var j = 0; j < elsNames.length; j++) {
        var checkit = 0;
        var checktxt = 0;
        var checkNotxt = 0;
        var elsVal = document.getElementsByName(elsNames[j]);
        var elsText = document.getElementById(ageIDs[j]).value;
        for (var i = 0; i < elsVal.length; i++) {
            if (elsVal[i].checked) {
                elsResponses[j] = elsVal[i].value; // yes=0 and no=1
                checkit++;
                if (elsVal[i].value === "0/" && elsText.length < 1) { //if question marked yes & no txt
                    checktxt++;
                } else if (elsVal[i].value === "1/" && elsText.length >=1) { //if question marked yes & no txt
                    checkNotxt++;
                } else if (elsVal[i].value === "0/" && elsText.length >=1) {
                    elsAges[j]=elsText;
                } else if (elsVal[i].value === "1/" ) {
                    elsAges[j]=0;
                }
            }
        }
        if (checkit > 0 && checktxt+checkNotxt > 0) {
            if (checktxt > 0) {
                alert("For every item checked Yes, please enter your age in the corresponding text box.");
                result = true;
                return false;
            } else if (checkNotxt > 0) {
                alert("Do not enter an age unless checking Yes.");
                result = true;
                return false;
            }
        } else if (checkit === 0) {
            alert("Please answer all of the questions on this page to complete the study.");
            result = true;
            return false;
        } else if (checkit > 0 && checktxt+checkNotxt === 0) {
            result = false;
        }
    }
    if (result === true) {
        return false;
    } else {
        jsPsych.data.addProperties({elsResp: elsResponses});
        jsPsych.data.addProperties({elsAge: elsAges});
        return true;
    }
};

// specify the questionnaire files
var demographics = {
    type: 'external-html',
    url: "demographics.html",
    cont_btn: "submitDemo",
    check_fn: check_demo
}

var pssquestionnaire = {
    type:'external-html',
    url: "PSS.html",
    execute_script: true,
    cont_btn: "submitPSS",
    check_fn: check_PSS
};

var elsquestionnaire = {
    type:'external-html',
    url: "ELS.html",
    execute_script: true,
    cont_btn: "submitELSQ",
    check_fn: check_ELS
};

/********************
 * EXPLORATION GAME*
 ********************/

// Welcome & Instruction Pages
var instruction1 = {
    type: 'external-html',
    url: "instruct-1.html",
    cont_btn: "next",
};

var instruction2 = {
    type: 'external-html',
    url: "instruct-2.html",
    cont_btn: "next",
};

var instructions = {
    type: "instructions",
    pages: ['<img src="images/Instructions3.JPG">',
        '<img src="images/Instructions4.JPG">',
        '<img src="images/Instructions5.JPG">',
        '<img src="images/Instructions6.JPG">',
        '<img src="images/Instructions7.JPG">'],
    show_clickable_nav: true
};
experiment.push(instruction1, demographics, pssquestionnaire, instruction2, instructions);
/* create timeline */



/* define welcome message trial */
var welcome = {
    type: "html-keyboard-response",
    stimulus: "Welcome to the experiment. Press any key to begin."
};
experiment.push(welcome);



// function UniformDistribution() {
//     min = 1;
//     max = 10;
//     min = Math.ceil(min);
//     max = Math.floor(max);
//     barlength = Math.floor(Math.random() * (max - min + 1)) + min;
//     return barlength;
// };
//
//
// timeline.push(UniformDistribution);

var trialStimTemplate =
    "<p id='left_selection_prompt' ></p>";


// function trials() {
//     numberoftrials = 2;
//     for (let i=0; i<numberoftrials; i++){
//         min = 1;
//         max = 10;
//         number = Math.floor(Math.random() * 10);
//         if (number === 1){
//             var length1 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">_</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate1 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length1, estimate1, fixation);
//
//         }
//         if (number === 2){
//             var length2 ={
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">__</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate2 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length2, estimate2, fixation);
//         }
//         if (number === 3){
//             var length3 ={
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">___</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate3 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length3, estimate3, fixation);
//         }
//         if (number === 4){
//             var length4 ={
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">____</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate4 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length4, estimate4, fixation);
//         }
//         if (number === 5){
//             var length5 ={
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">_____</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate5 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length5, estimate5, fixation);
//         }
//         if (number === 6){
//             var length6 ={
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">______</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate6 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length6, estimate6, fixation);
//
//         }
//         if (number === 7){
//             var length7 ={
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">_______</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate7 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length7, estimate7, fixation);
//         }
//         if (number === 8){
//             var length8 ={
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">________</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate8 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length8, estimate8, fixation);
//         }
//         if (number === 9){
//             var length9 ={
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">_________</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate9 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length9, estimate9, fixation);
//         }
//         if (number === 10){
//             var length10 ={
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">__________</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             }
//             var estimate10 = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">Press the number key on your keyboard that corresponds to your estimated length of the bar that was just flashed</div>',
//                 choices: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
//             }
//             var fixation = {
//                 type: 'html-keyboard-response',
//                 stimulus: '<div style="font-size:60px;">+</div>',
//                 choices: jsPsych.NO_KEYS,
//                 trial_duration: 1000,
//             };
//
//             experiment.push(length10, estimate10, fixation);
//         }
//     }
// }
// trials();
//
// var fixation = {
//     type: 'html-keyboard-response',
//     stimulus: '<div style="font-size:60px;">+</div>',
//     choices: jsPsych.NO_KEYS,
//     trial_duration: 1000,
// };
//
// var blank = {
//     type: 'html-keyboard-response',
//     stimulus: '<div style="font-size:60px;"></div>',
//     choices: jsPsych.NO_KEYS,
//     trial_duration: 1000,
// };

var test_stimuli = [
    { stimulus: '<div style=\"font-size:60px;\"></div>', trial_duration: 100, correct_response: '0', statement: 'correct answer is 0'},
    { stimulus: '<div style="font-size:60px;">_</div>', trial_duration: 100, correct_response: '1', statement: 'correct answer is 1'},
    { stimulus: '<div style="font-size:60px;">__</div>', trial_duration: 100, correct_response: '2', statement: 'correct answer is 2'},
    { stimulus: '<div style="font-size:60px;">___</div>', trial_duration: 100, correct_response: '3', statement: 'correct answer is 3'},
    { stimulus: '<div style="font-size:60px;">____</div>', trial_duration: 100, correct_response: '4', statement: 'correct answer is 4'},
    { stimulus: '<div style="font-size:60px;">_____</div>', trial_duration: 100, correct_response: '5', statement: 'correct answer is 5'},
    { stimulus: '<div style="font-size:60px;">______</div>', trial_duration: 100, correct_response: '6', statement: 'correct answer is 6'},
    { stimulus: '<div style="font-size:60px;">_______</div>', trial_duration: 100, correct_response: '7', statement: 'correct answer is 7'},
    { stimulus: '<div style="font-size:60px;">________</div>', trial_duration: 100, correct_response: '8', statement: 'correct answer is 8'},
    { stimulus: '<div style="font-size:60px;">_________</div>', trial_duration: 100, correct_response: '9', statement: 'correct answer is 9'},
];

var others = [
    { stimulus: '<img src="images/other1.JPG">, <img src="images/other2.JPG">, <img src="images/other3.JPG">'},
];


var fixation = {
    type: 'html-keyboard-response',
    stimulus: '<div style="font-size:60px;">+</div>',
    choices: jsPsych.NO_KEYS,
    trial_duration: 1000,
    data: {
        task: 'fixation'
    }
};

var test = {
    type: 'html-keyboard-response',
    stimulus: jsPsych.timelineVariable('stimulus'),
    choices: jsPsych.NO_KEYS,
    trial_duration: 100,
}


var reveal = {
    type: 'html-keyboard-response',
    stimulus: jsPsych.timelineVariable('statement'),
    choices: jsPsych.NO_KEYS,
    trial_duration: 2000
}

var estimate = {
    type: 'html-keyboard-response',
    stimulus: '<img src="images/ruler.JPG">',
    choices: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    data: {
        task: 'response',
        correct_response: jsPsych.timelineVariable('correct_response')
    }
}


var test_procedure = {
    timeline: [fixation, test, estimate, reveal],
    timeline_variables: test_stimuli,
    randomize_order: true,
    repetitions: 1
}

experiment.push(test_procedure);



// let saveData;
// data = jsPsych.data.displayData();
// saveData = jsPsych.data.get().ignore(['stimulus', 'trial_type', 'trial_index', 'internal_node_id']).filterCustom(function(trial) {return trial.key_press != null});
//
//


/*******************
 * Run Task
 ******************/

jsPsych.init({
    timeline: experiment,
    on_finish: function() {
        data = jsPsych.data.displayData();
        alert("The experiment has finished.");
        // saveData.localSave('csv', 'testdata.csv');
    }
});
