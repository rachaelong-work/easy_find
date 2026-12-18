
/* =========================================================
   EASYFIND - UI RENDERER
   Handles all questionnaire screens and displays.
========================================================= */

window.EasyFindUI = (() => {

    "use strict";

    // =====================================================
    // MAIN SCREEN
    // =====================================================

    const screen = document.getElementById("screen");

    if (!screen) {
        console.error(
            'EasyFind UI initialisation failed: element "#screen" not found.'
        );
        return {};
    }

    // =====================================================
    // HELPER FUNCTIONS
    // =====================================================

    function clearScreen() {
        screen.innerHTML = "";
    }

    function createElement(tag, className = "", text = undefined) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function createButton(text, onClick, className = "primary-button") {

        const button = createElement(
            "button",
            className,
            text
        );

        button.type = "button";

        if (typeof onClick === "function") {
            button.addEventListener("click", onClick);
        }

        return button;
    }

    function createBackButton(onClick) {

        return createButton(
            "← Back",
            onClick,
            "text-button"
        );
    }

    function createRestartButton(onClick) {

        return createButton(
            "Start again",
            onClick,
            "text-button"
        );
    }

    // =====================================================
    // 1. WELCOME SCREEN
    // =====================================================

    function renderWelcome(onStart) {

        clearScreen();

        const container = createElement(
            "section",
            "welcome-screen"
        );

        container.appendChild(
            createElement(
                "p",
                "eyebrow",
                "ACTIVE HEALTH CLASS FINDER"
            )
        );

        container.appendChild(
            createElement(
                "h1",
                "",
                "Let's get active together!"
            )
        );

        container.appendChild(
            createElement(
                "p",
                "intro-text",
                "Answer a few simple questions and we'll recommend a programme that suits your needs."
            )
        );

        container.appendChild(
            createButton(
                "Find a class for me",
                onStart,
                "primary-button"
            )
        );

        screen.appendChild(container);
    }

    // =====================================================
    // 2. LOCATION SELECTION
    // =====================================================

    function renderLocation(
        locations,
        selectedLocation,
        actions
    ) {

        clearScreen();

        const container = createElement(
            "section",
            "location-screen"
        );

        container.appendChild(
            createElement(
                "p",
                "eyebrow",
                "YOUR PREFERRED LOCATION"
            )
        );

        container.appendChild(
            createElement(
                "h2",
                "",
                "Where would you like to attend?"
            )
        );

        container.appendChild(
            createElement(
                "p",
                "question-description",
                "Choose the Active Health location that is most convenient for you."
            )
        );

        const locationOptions = createElement(
            "div",
            "location-options"
        );

        locations.forEach(location => {

            const button = createButton(
                "",
                () => actions.select(location.id),
                "choice-card"
            );

            button.setAttribute(
                "aria-pressed",
                String(selectedLocation === location.id)
            );

            if (selectedLocation === location.id) {
                button.classList.add("selected");
            }

            button.appendChild(
                createElement(
                    "strong",
                    "",
                    location.name
                )
            );

            button.appendChild(
                createElement(
                    "span",
                    "",
                    location.address
                )
            );

            locationOptions.appendChild(button);

        });

        container.appendChild(locationOptions);

        container.appendChild(
            createButton(
                "Continue",
                actions.continue,
                "primary-button"
            )
        );

        container.appendChild(
            createBackButton(actions.back)
        );

        screen.appendChild(container);
    }

    // =====================================================
    // 3. YES / NO QUESTION SCREEN
    // =====================================================

    function renderQuestion(question, actions) {

        clearScreen();

        const container = createElement(
            "section",
            "question-screen"
        );

        container.appendChild(
            createElement(
                "p",
                "eyebrow",
                "LET'S FIND YOUR PROGRAMME"
            )
        );

        container.appendChild(
            createElement(
                "h2",
                "",
                question.question
            )
        );

        container.appendChild(
            createElement(
                "p",
                "question-description",
                question.description
            )
        );

        const answerButtons = createElement(
            "div",
            "answer-buttons"
        );

        answerButtons.appendChild(
            createButton(
                "Yes",
                () => actions.answer(true),
                "primary-button"
            )
        );

        answerButtons.appendChild(
            createButton(
                "No",
                () => actions.answer(false),
                "secondary-button"
            )
        );

        container.appendChild(answerButtons);

        container.appendChild(
            createBackButton(actions.back)
        );

        container.appendChild(
            createRestartButton(actions.restart)
        );

        screen.appendChild(container);
    }

    // =====================================================
    // 4. ASSESSMENT / GROUP EXERCISE CHOICE SCREEN
    // =====================================================

    function renderChoiceScreen(
        title,
        description,
        options,
        actions
    ) {

        clearScreen();

        const container = createElement(
            "section",
            "question-screen"
        );

        container.appendChild(
            createElement(
                "p",
                "eyebrow",
                "FIND YOUR PROGRAMME"
            )
        );

        container.appendChild(
            createElement(
                "h2",
                "",
                title
            )
        );

        container.appendChild(
            createElement(
                "p",
                "question-description",
                description
            )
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
                createElement(
                    "strong",
                    "",
                    option.title
                )
            );

            button.appendChild(
                createElement(
                    "span",
                    "",
                    option.description
                )
            );

            button.appendChild(
                createElement(
                    "span",
                    "choice-arrow",
                    "Choose this →"
                )
            );

            optionsContainer.appendChild(button);

        });

        container.appendChild(optionsContainer);

        container.appendChild(
            createBackButton(actions.back)
        );

        container.appendChild(
            createRestartButton(actions.restart)
        );

        screen.appendChild(container);
    }

    // =====================================================
    // 5. RECOMMENDATION SCREEN
    // =====================================================

    function renderRecommendation(
        recommendation,
        location,
        searchUrl,
        actions
    ) {

        clearScreen();

        const container = createElement(
            "section",
            "results-screen"
        );

        container.appendChild(
            createElement(
                "p",
                "eyebrow",
                "YOUR MATCH"
            )
        );

        container.appendChild(
            createElement(
                "h2",
                "",
                "We've found something for you!"
            )
        );

        // Recommendation card
        const card = createElement(
            "article",
            "recommendation-card"
        );

        card.appendChild(
            createElement(
                "span",
                "recommendation-label",
                "RECOMMENDED FOR YOU"
            )
        );

        card.appendChild(
            createElement(
                "h3",
                "",
                recommendation.title
            )
        );

        card.appendChild(
            createElement(
                "p",
                "",
                recommendation.description
            )
        );

        // Programme options
        const programmeList = createElement(
            "div",
            "programme-list"
        );

        recommendation.programmes.forEach(programme => {

            const programmeBox = createElement(
                "div",
                "programme-option",
                programme
            );

            programmeList.appendChild(programmeBox);

        });

        card.appendChild(programmeList);

        // Preferred venue
        if (location) {

            card.appendChild(
                createElement(
                    "p",
                    "venue-label",
                    `Preferred venue: ${location.name}`
                )
            );

        }

        container.appendChild(card);

        // Availability information
        container.appendChild(
            createElement(
                "p",
                "availability-note",
                "Check the official ActiveSG listing for available sessions, schedules, fees and registration details. Availability must be confirmed on ActiveSG."
            )
        );

        // Search ActiveSG
        container.appendChild(
            createButton(
                "Search ActiveSG programmes",
                () => actions.openSearch(searchUrl),
                "primary-button"
            )
        );

        container.appendChild(
            createRestartButton(actions.restart)
        );

        screen.appendChild(container);
    }

    // =====================================================
    // 6. FULLY BOOKED SCREEN
    // =====================================================

    function renderFullyBooked(
        programmeName,
        actions
    ) {

        clearScreen();

        const container = createElement(
            "section",
            "results-screen fully-booked-screen"
        );

        container.appendChild(
            createElement(
                "p",
                "eyebrow",
                "CLASS AVAILABILITY"
            )
        );

        container.appendChild(
            createElement(
                "h2",
                "",
                "Programmes Fully Booked"
            )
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
            createRestartButton(actions.restart)
        );

        screen.appendChild(container);
    }

    // =====================================================
    // 7. NO RECOMMENDATION SCREEN
    // =====================================================

    function renderNoRecommendation(actions) {

        clearScreen();

        const container = createElement(
            "section",
            "results-screen"
        );

        container.appendChild(
            createElement(
                "p",
                "eyebrow",
                "LET'S KEEP EXPLORING"
            )
        );

        container.appendChild(
            createElement(
                "h2",
                "",
                "Let's explore more programmes!"
            )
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
                actions.openSearch,
                "primary-button"
            )
        );

        container.appendChild(
            createRestartButton(actions.restart)
        );

        screen.appendChild(container);
    }

    // =====================================================
    // EXPORT UI FUNCTIONS
    // =====================================================

    return {

        renderWelcome,

        renderLocation,

        renderQuestion,

        renderChoiceScreen,

        renderRecommendation,

        renderFullyBooked,

        renderNoRecommendation

    };

})();
