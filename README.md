# Meta-Emotion Task (jsPsych)

This repository contains an online experimental task built with [jsPsych](https://www.jspsych.org/) to study **meta-emotional processing**.  
Participants are shown pairs of emotional images (IAPS stimuli) and asked to make judgments about which picture evokes more positive emotions, followed by evaluation and confidence ratings.

---

## ✨ Features

- **Calibration Phase**  
  - Participants view two images sequentially.  
  - Choose which image evokes more positive emotion (`1 = first image`, `2 = second image`).  
  - Short breaks are included after every block of 38 trials.  

- **Evaluation Phase**  
  - Participants rate whether the emotional response to a single image is above or below the midpoint of all images.  
  - Provide a confidence rating on a 4-point Likert scale.  

- **Practice Block**  
  - Optional practice trials with a small set of images.  

- **Instructions**  
  - Clear instructions are displayed before each phase.  
  - Instructions and breaks are styled consistently in dark mode (white text on black background).  

---

## 📂 Repository Structure

```
meta-emotion-task/
│
├── index.html                 # Entry point, loads jsPsych and experiment
├── assets/
│   ├── img/                   # Stimuli (IAPS images)
│   └── js/
│       └── experiment.js      # Main task logic
└── README.md                  # This file
```

---

## ⚙️ Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/meta-emotion-task.git
   cd meta-emotion-task
   ```

2. **Add jsPsych library**  
   Make sure you have the latest version of [jsPsych](https://www.jspsych.org/7.0/) included in your `index.html`.

3. **Stimuli**  
   - Place IAPS images into `assets/img/`.  
   - Update `experiment.js` with the filenames of your stimuli if using a different set.

---

## ▶️ Running the Task

1. Start a simple local server (Python example):
   ```bash
   python3 -m http.server 8000
   ```
2. Open the task in your browser:
   ```
   http://localhost:8000/index.html
   ```

3. Follow the on-screen instructions to complete the experiment.

---

## ⌨️ Key Bindings

- **Calibration Phase**  
  - `1` → Select the first image  
  - `2` → Select the second image  

- **Evaluation Phase**  
  - `1` → Above midpoint  
  - `2` → Below midpoint  
  - Likert scale: `1–4` → Confidence rating  

- **Control**  
  - **Spacebar** → Continue after breaks  
  - **Esc** → Abort a trial (for debugging only)

---

## 📊 Data Output

jsPsych automatically records:
- Trial number (`trialnum`)
- Stimulus filenames (`image1`, `image2`, or `image`)
- Participant choices
- Response times (`rt`)
- Confidence ratings (evaluation phase)
- Trial type and phase labels

Data can be downloaded from the browser or sent to a server depending on your configuration.

---

## 🧑‍🔬 Authors & License

Developed by the **Meta Lab, University of Sydney**.  
Licensed under the MIT License — see [LICENSE](LICENSE) for details.

---

## 📌 Notes

- This experiment uses **IAPS images**. Ensure you have appropriate licensing/permissions to distribute these images.  
- Breaks are set to occur every **38 trials**, consistent with the MATLAB implementation.  
- The task defaults to **dark mode** (black background, white text).  
