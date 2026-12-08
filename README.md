# StudyFlow – Exam Countdown & Planner

**Live Application:** [https://ani-bayadyan.github.io/devenir-etudiant/]

## 1. About the Project

StudyFlow is a simple web application designed to help UFAR students organize their exams and manage their study time.

The application allows students to add upcoming exams, check how many days remain until each exam, and use a Pomodoro timer to organize focused study sessions.

Our goal is to make exam preparation easier and help students manage their time more effectively.

## 2. Main Features

### Exam Management
- Add exams by entering the subject name and exam date.
- Delete exams from the list.
- Automatically sort exams by date.
- Save exam information in the browser using localStorage.

### Pomodoro Study Timer
- Start a 25-minute study countdown.
- Choose a custom study duration.
- Pause and resume the timer.
- Reset the timer.
- Display a message when the study session is completed.

### User Interface
- Simple and user-friendly dashboard.
- Responsive layout for different screen sizes.
- Clear exam cards and timer controls.

## 3. Team Members and Responsibilities

Our team consists of four members:

| Team Member | File | Responsibility |
|---|---|---|
| [Armenuhi] | index.html | Page layout, exam input form, exam list container, and timer display |
| [Margarita] | style.css | Visual styling, responsive design, grid/cards, button states, and timer colors |
| [Hasmik] | planner.js | Adding and deleting exams, sorting by date, and saving exams to localStorage |
| [Ani] | timer.js | Pomodoro countdown, custom minutes, start, pause, resume, and reset controls |

## 4. Technologies Used

- **HTML5** – Website structure.
- **CSS3** – Styling and responsive design.
- **JavaScript** – Exam management and timer functionality.
- **localStorage** – Saving exam information in the browser.
- **Git and GitHub** – Version control and team collaboration.
- **GitHub Pages** – Publishing the application.

## 5. Project Structure

```text
devenir-etudiant/
│
├── .github/
│   └── workflows/
│       └── check.yml
│
├── index.html
├── style.css
├── planner.js
├── timer.js
│
├── README.md
├── TESTING.md
├── AI_USAGE.md
└── .gitignore
```

## 6. How to Run the Application Locally

You do not need to install any additional frameworks or libraries.

1. Clone the repository from GitHub:

```bash
git clone https://github.com/ani-bayadyan/devenir-etudiant.git
```

2. Open the downloaded project folder: 
```bash
cd devenir-etudiant
```

3. Open the folder in Visual Studio Code.

4. Open `index.html` in your browser.

You can also use the Live Server extension in Visual Studio Code.

## 7. How to Use StudyFlow

1. Open the application.
2. Enter an exam subject and select its date.
3. Click **Add Exam**.
4. View your upcoming exams and their countdowns.
5. Open the Study Timer section.
6. Choose your desired study duration.
7. Click **Start** to begin studying.
8. Use **Pause**, **Resume**, or **Reset** to control the timer.

## 8. Team Collaboration

The project was developed collaboratively using GitHub.

Each team member worked on an assigned part of the application using a separate Git branch. Changes were submitted through Pull Requests and reviewed by teammates before being merged into the main branch.

---

**StudyFlow – Plan your exams. Manage your time. Study smarter.**
