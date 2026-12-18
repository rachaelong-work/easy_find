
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

    // Welcome screen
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

    // Location selection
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
            createButton("Continue", actions.continue)
        );

        container.appendChild(
            createButton("← Back", actions.back, "text-button")
        );

        screen.appendChild(container);

    }

    // Yes / No question screen
    function renderQuestion(question, actions) {

        clearScreen();

        const container = createElement("section", "question-screen");

        container.appendChild(
            createElement("h2", "", question.question)
        );

        container.appendChild(
            createElement(
                "p",
                "question-description",
                question.description
            )
        );

        const buttons = createElement("div", "answer-buttons");

        buttons.appendChild(
            createButton(
                "Yes",
                () => actions.answer(true),
                "primary-button"
            )
        );

        buttons.appendChild(
            createButton(
                "No",
                () => actions.answer(false),
                "secondary-button"
            )
        );

        container.appendChild(buttons);

        container.appendChild(
            createButton("← Back", actions.back, "text-button")
        );

        container.appendChild(
            createButton("Start again", actions.restart, "text-button")
        );

        screen.appendChild(container);

    }

    // Assessment / group exercise selection
    function renderChoiceScreen(title, description, options, actions) {

        clearScreen();

        const container = createElement("section", "question-screen");

        container.appendChild(
            createElement("p", "eyebrow", "FIND YOUR PROGRAMME")
        );

        container.appendChild(
            createElement("h2", "", title)
        );

        container.appendChild(
            createElement("p", "question-description", description)
        );

        const optionsContainer = createElement(
            "div",
            "follow-up-options"
        );

        options.forEach(option => {

            const button = createButton(
                "",
                () => actions.select(option.id),
                "choice-card follow-up-card"
            );

            button.appendChild(
                createElement("strong", "", option.title)
            );

            button.appendChild(
                createElement("span", "", option.description)
            );

            button.appendChild(
                createElement("span", "choice-arrow", "Choose this →")
            );

            optionsContainer.appendChild(button);

        });

        container.appendChild(optionsContainer);

        container.appendChild(
            createButton("← Back", actions.back, "text-button")
        );

        container.appendChild(
            createButton("Start again", actions.restart, "text-button")
        );

        screen.appendChild(container);

    }

    // Recommendation screen
    function renderRecommendation(recommendation, location, searchUrl, actions) {

        clearScreen();

        const container = createElement("section", "results-screen");

        container.appendChild(
            createElement("p", "eyebrow", "YOUR MATCH")
        );

        container.appendChild(
            createElement("h2", "", "We've found something for you!")
        );

        const card = createElement("article", "recommendation-card");

        card.appendChild(
            createElement(
                "span",
                "recommendation-label",
                "RECOMMENDED FOR YOU"
            )
        );

        card.appendChild(
            createElement("h3", "", recommendation.title)
        );

        card.appendChild(
            createElement("p", "", recommendation.description)
        );


// Fully booked screen
function renderFullyBooked(programmeName, actions) {

    clearScreen();

    const container = createElement(
        "section",
        "results-screen fully-booked-screen"
    );

    container.appendChild(
        createElement("p", "eyebrow", "CLASS AVAILABILITY")
    );

    container.appendChild(
        createElement("h2", "", "Programmes Fully Booked")
    );

    container.appendChild(
        createElement(
            "p",
            "intro-text",
            `Sorry! There are currently no available sessions listed for ${programmeName} at your selected venue.`
        )
    );

    container.appendChild(
        createElement(
            "p",
            "availability-note",
            "Please check again later for new class schedules and registration opportunities."
        )
    );

    container.appendChild(
        createButton(
            "Search other ActiveSG programmes",
            actions.openSearch,
            "primary-button"
        )
    );

    container.appendChild(
        createButton(
            "Start again",
            actions.restart,
            "secondary-button"
        )
    );

    screen.appendChild(container);
}

       return {
    renderWelcome,
    renderLocation,
    renderQuestion,
    renderChoiceScreen,
    renderRecommendation,
    renderNoRecommendation,
    renderFullyBooked
};
    // No recommendation
    function renderNoRecommendation(actions) {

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
                "You can explore other Active Health programmes to find something that suits your interests."
            )
        );

        container.appendChild(
            createButton(
                "Explore ActiveSG programmes",
                actions.openSearch
            )
        );

        container.appendChild(
            createButton(
                "Start again",
                actions.restart,
                "secondary-button"
            )
        );

        screen.appendChild(container);

    }

    return {
        renderWelcome,
        renderLocation,
        renderQuestion,
        renderChoiceScreen,
        renderRecommendation,
        renderNoRecommendation
    };

})();
