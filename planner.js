(() => {
    "use strict";

    const STORAGE_KEY = "studyflow-exams-v1";

    const examForm = document.getElementById("exam-form");
    const subjectInput = document.getElementById("exam-subject");
    const dateInput = document.getElementById("exam-date");
    const examList = document.getElementById("exam-list");
    const feedback = document.getElementById("exam-feedback");

    if (!examForm || !subjectInput || !dateInput || !examList || !feedback) {
        console.error("Exam planner could not start: one or more HTML elements are missing.");
        return;
    }

    let exams = loadExams();

    function loadExams() {
        try {
            const savedValue = window.localStorage.getItem(STORAGE_KEY);
            if (!savedValue) return [];

            const parsedValue = JSON.parse(savedValue);
            if (!Array.isArray(parsedValue)) return [];

            return parsedValue.filter((exam) => {
                return exam
                    && typeof exam.id === "string"
                    && typeof exam.subject === "string"
                    && typeof exam.date === "string"
                    && /^\d{4}-\d{2}-\d{2}$/.test(exam.date);
            });
        } catch (error) {
            console.warn("Saved exams could not be loaded. Starting with an empty list.", error);
            return [];
        }
    }

    function saveExams() {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
            return true;
        } catch (error) {
            console.warn("Exams could not be saved in this browser.", error);
            return false;
        }
    }

    function showFeedback(message, isError = false) {
        feedback.textContent = message;
        feedback.classList.toggle("is-error", isError);
    }

    function parseLocalDate(dateString) {
        const parts = dateString.split("-").map(Number);
        if (parts.length !== 3 || parts.some((part) => !Number.isInteger(part))) {
            return null;
        }

        const [year, month, day] = parts;
        const date = new Date(year, month - 1, day);

        if (
            date.getFullYear() !== year
            || date.getMonth() !== month - 1
            || date.getDate() !== day
        ) {
            return null;
        }

        date.setHours(0, 0, 0, 0);
        return date;
    }

    function getDaysDifference(dateString) {
        const examDate = parseLocalDate(dateString);
        if (!examDate) return null;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const millisecondsPerDay = 24 * 60 * 60 * 1000;
        return Math.round((examDate.getTime() - today.getTime()) / millisecondsPerDay);
    }

    function formatExamDate(dateString) {
        const date = parseLocalDate(dateString);
        if (!date) return "Invalid date";

        return new Intl.DateTimeFormat(undefined, {
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(date);
    }

    function formatCountdown(dateString) {
        const daysLeft = getDaysDifference(dateString);

        if (daysLeft === null) return "Check date";
        if (daysLeft === 0) return "Today";
        if (daysLeft === 1) return "1 day left";
        if (daysLeft > 1) return `${daysLeft} days left`;
        if (daysLeft === -1) return "1 day ago";
        return `${Math.abs(daysLeft)} days ago`;
    }

    function createExamId() {
        if (window.crypto && typeof window.crypto.randomUUID === "function") {
            return window.crypto.randomUUID();
        }
        return `exam-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
    }

    function renderExams() {
        examList.replaceChildren();

        const sortedExams = [...exams].sort((first, second) => {
            return first.date.localeCompare(second.date)
                || first.subject.localeCompare(second.subject);
        });

        if (sortedExams.length === 0) {
            const emptyItem = document.createElement("li");
            emptyItem.className = "empty-state";
            emptyItem.textContent = "No exams added yet. Add your first exam above.";
            examList.appendChild(emptyItem);
            return;
        }

        sortedExams.forEach((exam) => {
            const item = document.createElement("li");
            item.className = "exam-item";

            const examMain = document.createElement("div");
            examMain.className = "exam-main";

            const subject = document.createElement("span");
            subject.className = "exam-subject";
            subject.textContent = exam.subject;

            const date = document.createElement("span");
            date.className = "exam-date";
            date.textContent = formatExamDate(exam.date);

            examMain.append(subject, date);

            const countdown = document.createElement("span");
            countdown.className = "exam-countdown";
            countdown.textContent = formatCountdown(exam.date);

            const daysLeft = getDaysDifference(exam.date);
            if (daysLeft === 0) countdown.classList.add("is-today");
            if (daysLeft !== null && daysLeft < 0) countdown.classList.add("is-past");

             const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-exam-button";
            deleteButton.dataset.examId = exam.id;
            deleteButton.setAttribute("aria-label", `Delete ${exam.subject} exam`);
            deleteButton.title = "Delete exam";
            deleteButton.textContent = "×";

            item.append(examMain, countdown,delateButton);
            examList.appendChild(item);
        });
    }

    examForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const subject = subjectInput.value.trim();
        const examDate = dateInput.value;

        if (!subject || !examDate) {
            showFeedback("Please enter a subject and choose an exam date.", true);
            return;
        }

        if (!parseLocalDate(examDate)) {
            showFeedback("Please choose a valid exam date.", true);
            return;
        }

        const newExam = {
            id: createExamId(),
            subject,
            date: examDate
        };

        exams.push(newExam);
        const wasSaved = saveExams();
        renderExams();

        examForm.reset();
        subjectInput.focus();
        if (wasSaved) {
            showFeedback(`${subject} was added to your exam list.`);
        } else {
            showFeedback(`${subject} was added for this session, but your browser could not save it for later.`, true);
        }
    });

    examList.addEventListener("click", (event) => {
        const deleteButton = event.target.closest("button[data-exam-id]");
        if (!deleteButton) return;

        const examId = deleteButton.dataset.examId;
        const examToDelete = exams.find((exam) => exam.id === examId);
        if (!examToDelete) return;

        exams = exams.filter((exam) => exam.id !== examId);
        const wasSaved = saveExams();
        renderExams();
        if (wasSaved) {
            showFeedback(`${examToDelete.subject} was deleted.`);
        } else {
            showFeedback(`${examToDelete.subject} was deleted for this session, but the change could not be saved for later.`, true);
        }
    });

    function scheduleDailyRefresh() {
        const now = new Date();
        const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const delay = nextMidnight.getTime() - now.getTime() + 1000;

        window.setTimeout(() => {
            renderExams();
            scheduleDailyRefresh();
        }, delay);
    }

    renderExams();
    scheduleDailyRefresh();
})();
