# Testing – StudyFlow

## 1. Introduction

This document describes the manual testing process for StudyFlow – Exam Countdown & Planner.

The purpose of testing is to verify that all application features work correctly and that users can interact with the website without errors.

Each test includes an action, an expected result, and a status.

### Test Status Definitions

- **Not run:** The test has not been performed yet.
- **Passed:** The test was performed and the expected result was achieved.
- **Failed:** The test was performed, but the expected result was not achieved.

All test statuses must be updated after the corresponding tests are performed.

## 2. Exam Management Testing

| Test | Action | Expected Result | Status |
|---|---|---|---|
| Add an exam | Enter a subject and date, then click Add Exam | The exam appears in the list | passed |
| Empty subject | Submit without entering a subject | The browser prevents submission | passed |
| Empty date | Submit without selecting a date | The browser prevents submission | passed |
| Delete an exam | Click the delete button | The selected exam disappears | passed |
| Sort exams | Add exams with different dates | Exams appear in chronological order | passed |
| Save exams | Refresh the browser | Previously saved exams remain visible | passed |

## 3. Timer Testing

| Test | Action | Expected Result | Status |
|---|---|---|---|
| Default timer | Open the application | Timer displays 25:00 | passed |
| Start timer | Click Start | Countdown begins | passed |
| Pause timer | Click Pause | Countdown stops | passed |
| Resume timer | Click Start again | Countdown continues from the remaining time | passed |
| Reset timer | Click Reset | Timer returns to the selected duration | passed |
| Custom duration | Enter 5 minutes and start | Timer begins at 05:00 |passed |
| Invalid duration | Enter a value outside the allowed range (1–180 minutes) | Value is adjusted to the allowed range | passed |
| Timer completion | Allow the timer to reach 00:00 | Completion message appears | passed |

## 4. General Website Testing

| Test | Action | Expected Result | Status |
|---|---|---|---|
| Open the website | Open the application in a browser | Website loads correctly | passed |
| Navigation links | Click the navigation links | Links navigate to the correct sections |passed |
| Responsive design | Open the website on different screen sizes | Website adjusts to different screen sizes | passed |
| Browser refresh | Refresh the page | Website continues working correctly |passed |
| Local execution | Open index.html in a browser | Application works locally | passed |
| GitHub Pages | Open the published website | Deployed application works correctly | passed |

## 5. Bugs Found and Fixed

The following issues were identified and corrected during development.

| Bug | Description | Solution |
|---|---|---|
| Exam sorting | Exams were not displayed in chronological order | Added sorting by exam date |
| Pause button | The Pause button's disabled condition was incorrect | Corrected the button's disabled condition |
| Countdown interval | The timer decreased by two seconds instead of one second per tick | Changed the countdown to decrease by one second per tick |

## 6. Testing Conclusion

Manual testing is used to verify that all main features of StudyFlow work as expected.

The application should be tested both locally and through GitHub Pages before submission.

Each test status should be updated according to its actual result. Any failed tests should be investigated, corrected, and tested again.