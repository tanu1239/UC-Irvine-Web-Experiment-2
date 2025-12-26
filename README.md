# Line Length Estimation Task (Precursor to Wisdom of Crowds Experiment)

This repository contains a simple browser-based behavioral experiment designed to collect **baseline human estimation data** for a visual length judgment task.

The experiment is intended as a **data-collection precursor** to a future wisdom-of-crowds study. The data gathered here will later be used as reference information (i.e., prior user estimates) to test whether new participants rely on aggregated crowd estimates when making judgments.

The task is intentionally minimal and does not require any background in psychology or experimental design.

---

## Overview

Participants complete **10 trials** of a visual estimation task.

On each trial:
1. A **black line** is briefly flashed on the screen for **100 milliseconds**.
2. The line disappears, and a **ruler** is displayed to provide a reference scale.
3. Participants estimate the length of the flashed line by **typing a number from 0–9** on the keyboard.
4. The experiment automatically advances to the next trial.

The task is fast-paced and relies on memory-based visual estimation rather than continuous visual comparison.

---

## Purpose

The goal of this experiment is to collect **individual-level estimation data** that can be reused in a subsequent experiment. In that future task:
- New participants will be shown **aggregated estimates** (e.g., the mean of prior users’ responses) after the line flash.
- The experiment will test whether participants adopt a **wisdom-of-crowds strategy**, such as relying on the average of prior estimates, rather than making independent judgments.

This repository therefore represents the **first stage** of a multi-part experimental pipeline.

---

## Repository Structure

The project follows a standard static web experiment layout:


### Key Components

#### `public/`
Contains all client-facing files served to the browser.

- **HTML files**  
  Define the experiment flow, including instructions and the main task.
- **`js/task.js`**  
  Implements the experiment logic:
  - Line flash timing (100 ms)
  - Trial sequencing
  - Keyboard response handling (keys 0–9)
  - Data recording per trial
- **Images and CSS**  
  Visual stimuli (line, ruler) and styling.

---

## Running the Experiment

### Local Testing

To run the experiment locally:

1. Clone or download this repository.
2. Serve the directory using a local web server:
   ```bash
   python -m http.server
