
/* =========================================================
   EASYFIND - UI RENDERER
========================================================= */

window.EasyFindUI = (() => {
    const screen = document.getElementById("screen");

    function clearScreen() {
        screen.innerHTML = "";
    }

    function createElement(tag, className, text) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function createButton(text, onClick, className = "") {
        const button = createElement(
            "button",
            className || "primary-button",
            text
        );

        button.type = "button";
        button.addEventListener("click", onClick);

        return button;
    }

    function renderWelcome(onStart) {
        clearScreen();

        const container = createElement("section", "welcome-screen");

        container.appendChild(
            createElement("p", "eyebrow", "ACTIVE HEALTH CLASS FINDER")
        );

        container.appendChild(
            createElement("h1", "", "Let's get active together!")
        );

        container.appendChild(
            createElement(
                "p",
                "intro-text",
                "Answer a few simple questions and we'll recommend a programme that suits your needs."
            )
        );

        container.appendChild(
            createButton("Find a class for me", onStart)
        );

        screen.appendChild(container);
    }

    function renderQuestion(question, questionNumber, totalQuestions, actions) {
        clearScreen();

        const container = createElement("section", "question-screen");

        const progress = createElement(
            "p",
            "progress-text",
            `QUESTION ${questionNumber} OF ${totalQuestions}`
        );

        container.appendChild(progress);

        const progressTrack = createElement("div", "progress-track");
        const progressBar = createElement("div", "progress-bar");

        progressBar.style.width =
            `${(questionNumber / totalQuestions) * 100}%`;

        progressTrack.appendChild(progressBar);
        container.appendChild(progressTrack);

        container.appendChild(
            createElement("h2", "", question.question)
        );

        container.appendChild(
            createElement("p", "question-description", question.description)
        );

        const buttons = createElement("div", "answer-buttons");

        buttons.appendChild(
            createButton("Yes", () => actions.answer(true), "primary-button")
        );

        buttons.appendChild(
            createButton("No", () => actions.answer(false), "secondary-button")
        );

        container.appendChild(buttons);

        if (questionNumber > 1) {
            container.appendChild(
                createButton(
                    "← Back",
                    actions.back,
                    "text-button"
                )
            );
        }

        container.appendChild(
            createButton(
                "Start again",
                actions.restart,
                "text-button"
            )
        );

        screen.appendChild(container);
    }

    function renderLocation(locations, selectedLocation, actions) {
        clearScreen();

        const container = createElement("section", "location-screen");

        container.appendChild(
            createElement("p", "eyebrow", "YOUR PREFERRED LOCATION")
        );

        container.appendChild(
            createElement("h2", "", "Where would you like to attend?")
        );

        locations.forEach(location => {
            const button = createButton(
                "",
                () => actions.select(location.id),
                "choice-card"
            );

            button.appendChild(
                createElement("strong", "", location.name)
            );

            button.appendChild(
                createElement("span", "", location.address)
            );

            if (selectedLocation === location.id) {
                button.classList.add("selected");
            }

            container.appendChild(button);
        });

        container.appendChild(
            createButton("Continue", actions.continue, "primary-button")
        );

        container.appendChild(
            createButton("← Back", actions.back, "text-button")
        );

        screen.appendChild(container);
    }

    function renderRecommendation(recommendation, location, searchUrl, actions) {
        clearScreen();

        const container = createElement("section", "results-screen");

        container.appendChild(
            createElement("p", "eyebrow", "YOUR MATCH")
        );

        container.appendChild(
            createElement("h2", "", "We've found a programme for you!")
        );

        const card = createElement("article", "recommendation-card");

        card.appendChild(
            createElement("span", "recommendation-label", "RECOMMENDED FOR YOU")
        );

        card.appendChild(
            createElement("h3", "", recommendation.title)
        );

        card.appendChild(
            createElement("p", "", recommendation.description)
        );

        card.appendChild(
            createElement(
                "p",
                "programme-options",
                recommendation.programmes.join("  •  ")
            )
        );

        card.appendChild(
            createElement("p", "venue-label", `Preferred venue: ${location.name}`)
        );

        container.appendChild(card);

        container.appendChild(
            createElement(
                "p",
                "availability-note",
                "View the official ActiveSG listing for available sessions, fees and registration details."
            )
        );

        const searchButton = createButton(
            "View available classes",
            () => actions.openSearch(searchUrl),
            "primary-button"
        );

        container.appendChild(searchButton);

        container.appendChild(
            createButton("Start again", actions.restart, "secondary-button")
        );

        screen.appendChild(container);
    }

    function renderNoRecommendation(location, actions) {
        clearScreen();

        const container = createElement("section", "results-screen");

        container.appendChild(
            createElement("p", "eyebrow", "LET'S KEEP EXPLORING")
        );

        container.appendChild(
            createElement("h2", "", "Let's explore more programmes!")
        );

        container.appendChild(
            createElement(
                "p",
                "intro-text",
                "Based on your answers, we couldn't identify a specific match from these four programmes. You can browse other Active Health programmes and find something that interests you."
            )
        );

        container.appendChild(
            createButton(
                "Explore ActiveSG programmes",
                () => actions.openSearch(
                    "https://activesg.gov.sg/programmes"
                )
            )
        );

        container.appendChild(
            createButton("Start again", actions.restart, "secondary-button")
        );

        screen.appendChild(container);
    }

    return {
        renderWelcome,
        renderQuestion,
        renderLocation,
        renderRecommendation,
        renderNoRecommendation
    };
})();
