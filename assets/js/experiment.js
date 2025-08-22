/* 
===============================================================
=              STIMULI              =
===============================================================
*/



const iaps = [
  "assets/img/2019.jpg",
  "assets/img/8205.jpg",
  "assets/img/2339.jpg",
  "assets/img/4616.jpg",
  "assets/img/2342.jpg",
  "assets/img/7530.jpg",
  "assets/img/2217.jpg",
  "assets/img/2152.jpg",
  "assets/img/2373.jpg",
  "assets/img/8600.jpg",
  "assets/img/8330.jpg",
  "assets/img/8032.jpg",
  "assets/img/5990.jpg",
  "assets/img/5300.jpg",
  "assets/img/4700.jpg",
  "assets/img/2442.jpg",
  "assets/img/2250.jpg",
  "assets/img/2055.jpg",
  "assets/img/1740.jpg",
  "assets/img/1942.jpg"
];


var preload = {
    type: jsPsychPreload,
    images: iaps
}


// Generate all pairwise comparisons from iaps
// Set ordered=true to include both (A,B) and (B,A); set ordered=false for unique unordered pairs only
function makePairs(arr, ordered = true) {
  const pairs = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (i === j) continue; // exclude self-pairs
      if (!ordered && j <= i) continue; // skip reverse duplicates when unordered
      pairs.push({ image1: arr[i], image2: arr[j] });
    }
  }
  return pairs;
}

// Use ordered pairs by default so each image appears in both positions
var calibration_timeline_variables = makePairs(iaps, true);



// Generate full set of IAPS images for evaluation
var full_set_images = {
  image: iaps
}
var evaluation_timeline_variables = jsPsych.randomization.factorial(full_set_images, 1);


/* 
===============================================================
=              CALIBRATION              =
===============================================================
*/


var calibration = {
  timeline: [
    
    
       // Check Fullscreen
    {
      timeline: [

        {type: jsPsychFullscreen,
          message: '<p>You need to be in fullscreen mode to continue the experiment! <br></br> Please click the button below to enter fullscreen mode.<br></br><p>',
          fullscreen_mode: true,
          on_finish: function(){
            in_fullscreen = true;
          }
        }
      ],
      conditional_function: function(){
        if(in_fullscreen === true){
          return false;
        } else {
          return true;
        }
      }
    },

    // Fixation
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: '<p class="fixation">+</p>',
      trial_duration: 500,
      choices: "NO_KEYS",
      data: {type: "fixation"}
    },
    
    // Image 1
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: function(){
        return '<img class="task-image" src="' + jsPsych.evaluateTimelineVariable('image1') + '" />';
      },
      trial_duration: 500,
      choices: "NO_KEYS",
      data: {type: "image1"}
    },
    
    // Fixation
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: '<p class="fixation">+</p>',
      trial_duration: 500,
      choices: "NO_KEYS",
      data: {type: "fixation"}
    },
    
    // Image 2
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: function(){
        return '<img class="task-image" src="' + jsPsych.evaluateTimelineVariable('image2') + '" />';
      },
      trial_duration: 500,
      choices: "NO_KEYS",
      data: {type: "image2"}
    },
    
    // Response
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: `
    <div style="font-size: 24pt; text-align: center; margin-bottom: 60px;">
      Which picture makes you feel more positive emotions - the first one or the second one?
    </div>
    <div style="font-size: 20pt; text-align: center; margin-top: 40px;">
      <span style="margin-right: 120px;">1: The first picture</span>
      <span>2: The second picture</span>
    </div>
  `,
      data: {type: "response"},
      choices: ['1', '2']
    },
    
    // ITI
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: '',
      trial_duration: 500,
      choices: "NO_KEYS",
      data: {type: "ITI"}
    },
    

    // Rest Screen
    {
      timeline: [
        {
          type: jsPsychInstructions,
          pages: ['<h2>Break Time</h2><p>When you are ready, press the spacebar to continue the experiment.</p>'],
          show_clickable_nav: true,
          allow_backward: false,
          button_label_next: 'Continue',
          data: {type: "Rest"}
        }
      ],
      conditional_function: function(){
         if (trialnum > 0 && trialnum % 38 === 0) {
          return true;
        } else {
          return false
        }
      }
    },


    // Summary Trial
    {
      type: jsPsychCallFunction,
      func: function(data){
      },
      on_finish: function(data){
        
        // Store Relevant Data
        data.phase = "Calibration";
        data.type = "Summary Trial";
        data.trialnum = trialnum;
        data.image1 = jsPsych.evaluateTimelineVariable('image1');
        data.image2 = jsPsych.evaluateTimelineVariable('image2');
        data.response = jsPsych.data.get().filter({type: "response"}).last(1).values()[0].response;
        data.rt = jsPsych.data.get().filter({type: "response"}).last(1).values()[0].rt;
        
        trialnum++; // increment trial number
        
      }
    }
    
    
    
  ],
  timeline_variables: calibration_timeline_variables,
  randomize_order: true,
  on_timeline_finish: function(){
    trialnum = 1; //reset trial numbers
  }
}




/* 
===============================================================
=              EVALUATION              =
===============================================================
*/


var evaluation = {
  timeline: [
    // Fixation
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: '<p class="fixation">+</p>',
      trial_duration: 500,
      choices: "NO_KEYS",
      data: {type: "fixation"}
    },
    
    // Image 
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: function(){
        return '<img class="task-image" src="' + jsPsych.evaluateTimelineVariable('image') + '" />';
      },
      trial_duration: 500,
      choices: "NO_KEYS",
      data: {type: "image1"}
    },
    
    // Response
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: `
    <div style="font-size: 24pt; text-align: center; margin-bottom: 60px;">
      Is the positive emotional value you experienced higher or lower than the midpoint of all pictures?
    </div>
    <div style="font-size: 20pt; text-align: center; margin-top: 40px;">
      <span style="margin-right: 120px;">1: Higher</span>
      <span>2: Lower</span>
    </div>
  `,
      data: {type: "response"},
      choices: ['1', '2']
    },
    
    // Confidence Rating
    
    {
      type: jsPsychSurveyLikert,
      scale_width: 800,
      data: {type: "confidence"},
      questions: [
        {
          prompt: "<h2>Confidence:</h2>", 
          labels: [
            "(1) very unconfident", 
            "(2) unconfident", 
            "(3) confident", 
            "(4) very confident"
          ]
        }
      ]
    },
    
    // ITI
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: '',
      trial_duration: 500,
      choices: "NO_KEYS",
      data: {type: "ITI"}
    },
    
    // Summary Trial
    {
      type: jsPsychCallFunction,
      func: function(data){
      },
      on_finish: function(data){
        
        // Store Relevant Data
        data.phase = "Evaluation";
        data.type = "Summary Trial";
        data.trialnum = trialnum;
        data.image = jsPsych.evaluateTimelineVariable('image');
        data.response = jsPsych.data.get().filter({type: "response"}).last(1).values()[0].response;
        data.rt = jsPsych.data.get().filter({type: "response"}).last(1).values()[0].rt;
        data.confidence = jsPsych.data.get().filter({type: "confidence"}).last(1).values()[0].response.Q0;
        
        trialnum++; // increment trial number
        
      }
    }
    
  ],
  timeline_variables: evaluation_timeline_variables,
  randomize_order: true,
  repetitions: 3
}


/* 
===============================================================
=              INSTRUCTION              =
===============================================================
*/


const instStyle = `
  <style>
    .inst {
      font-size: 20pt;
      line-height: 1.6;
      max-width: 70ch;
      margin: 0 auto;
      text-align: centre;
    }
    .inst .spacer { height: 24px; }
  </style>
`;

// Instructions trial
const instructions_cali = {
  type: jsPsychInstructions,
  pages: [
    instStyle + `
      <div class="inst">
        <p>During the experiment you will see two pictures in sequence. After both pictures, choose which one made you feel <strong>more positive emotion</strong>.<br>
        Press <strong>1</strong> for the first picture; press <strong>2</strong> for the second picture.</p>
    
        <div class="spacer"></div>
    
        <p>The experiment has <strong>10 blocks</strong>, with a short break between blocks.</p>
    
        <div class="spacer"></div>
    
        <p>There are <strong>no right or wrong answers</strong> - respond according to your <strong>intuition</strong>.</p>
    
        <div class="spacer"></div>
    
        <p>Please choose <em>the picture that makes you feel more positive emotion</em>, rather than judging the picture's inherent positivity or negativity.</p>
      </div>
    `
  ],
  show_clickable_nav: true,
  allow_backward: false,
  button_label_next: 'Continue'
};

const instructions_eval = {
  type: jsPsychInstructions,
  pages: [
    instStyle + `
      <div class="inst">
        <p>Judge <strong>how positive</strong> your feelings were for the picture you just saw.</p>
        <p>If your feeling was <strong>higher than the midpoint</strong> of all pictures you have seen, press <strong>1</strong>.<br>
        If it was <strong>lower than the midpoint</strong>, press <strong>2</strong>.</p>
    
        <div class="spacer"></div>
    
        <p>Then rate how <strong>confident</strong> you are in that decision:<br>
        <strong>1</strong> = not confident at all... <strong>4</strong> = very confident.<br>
        Please try to use the <strong>full range</strong> of the scale.</p>
    
        <div class="spacer"></div>
    
        <p>There are <strong>no right or wrong answers</strong> - respond according to your <strong>intuition</strong>.</p>
    
        <div class="spacer"></div>
    
        <p>Please choose <em>the picture that makes you feel more positive emotion</em>, not based on the picture's inherent positivity/negativity.</p>
      </div>
    `
  ],
  show_clickable_nav: true,
  allow_backward: false,
  button_label_next: 'Continue'
};