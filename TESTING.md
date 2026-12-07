# Testing – StudyFlow

## 1. Introduction

This document describes the manual testing performed on StudyFlow – Exam Countdown & Planner.

The purpose of testing was to make sure that all application features work correctly and that users can interact with the website without errors.

## 2. Exam Management Testing

| Test           | Action                                        | Expected Result                       | Status    |
| -------------- | --------------------------------------------- | ------------------------------------- | --------- |
| Add an exam    | Enter a subject and date, then click Add Exam | The exam appears in the list          | [To test] |
| Empty subject  | Submit without entering a subject             | The browser prevents submission       | [To test] |
| Empty date     | Submit without selecting a date               | The browser prevents submission       | [To test] |
| Delete an exam | Click the delete button                       | The selected exam disappears          | [To test] |
| Sort exams     | Add exams with different dates                | Exams appear in chronological order   | [To test] |
| Save exams     | Refresh the browser                           | Previously saved exams remain visible | [To test] |

## 3. Timer Testing

| Test             | Action                                  | Expected Result                    | Status    |
| ---------------- | --------------------------------------- | ---------------------------------- | --------- |
| Default timer    | Open the application                    | Timer displays 25:00               | [To test] |
| Start timer      | Click Start                             | Countdown begins                   | [To test] |
| Pause timer      | Click Pause                             | Countdown stops                    | [To test] |
| Resume timer     | Click Start again                       | Countdown continues                | [To test] |
| Reset timer      | Click Reset                             | Timer returns to selected duration | [To test] |
| Custom duration  | Enter 5 minutes and start               | Timer begins at 05:00              | [To test] |
| Invalid duration | Enter a value outside the allowed range | Invalid input is rejected          | [To test] |
| Timer completion | Allow the timer to reach 00:00          | Completion message appears         | [To test] |

## 4. General Website Testing

| Test              | Expected Result                           | Status    |
| ----------------- | ----------------------------------------- | --------- |
| Open the website  | Website loads correctly                   | [To test] |
| Navigation links  | Links navigate to the correct sections    | [To test] |
| Responsive design | Website adjusts to different screen sizes | [To test] |
| Browser refresh   | Website continues working correctly       | [To test] |
| Local execution   | Website works by opening index.html       | [To test] |
| GitHub Pages      | Published website works correctly         | [To test] |

## 5. Bugs Found and Fixed

The following issues should be recorded when discovered during testing.

| Bug            | Description                                           | Solution                    |
| -------------- | ----------------------------------------------------- | --------------------------- |
|                |                                                       |                             |
| Exam list      | Exams were not displayed in chronological order       | Added sorting by exam date  |
| Timer controls | timer pause button disable state, countdown interval  | Updated button states&#x20; |



## 6. Testing Conclusion

Manual testing is used to verify that the main features of StudyFlow work as expected.

The application should be tested both locally and through GitHub Pages before submission.

All test statuses must be updated after the tests have actually been performed.



