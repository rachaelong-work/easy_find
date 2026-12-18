
/* =========================================================
   ACTIVE SG EASYFIND
   APPLICATION CONTROLLER

   Responsibilities:
   1. Initialise the application.
   2. Manage questionnaire navigation.
   3. Store the user's selections.
   4. Display programme recommendations.
   5. Handle manual ActiveSG availability confirmation.
========================================================= */

(() => {

    "use strict";


    // =====================================================
    // 1. LOAD APPLICATION MODULES
    // =====================================================

    const Data = window.EasyFindData;
    const Matcher = window.EasyFindMatcher;
    const UI = window.EasyFindUI;


    // Check that all required modules are available.

    if (!Data || !Matcher || !UI) {

        console.error(
            "EasyFind modules failed to initialise.",
            {
                EasyFindData: !!Data,
                EasyFindMatcher: !!Matcher,
                EasyFindUI: !!UI
            }
        );

        return;
    }


    // =====================================================
    // 2. APPLICATION STATE
    // =====================================================

    const state = {

        selectedLocation: null,

        recommendation: null,

        currentStep: "welcome"

    };


    // =====================================================
    // 3. RESET AND RESTART
    // =====================================================

    function resetState() {

        state.selectedLocation = null;

        state.recommendation = null;

        state.currentStep = "welcome";

    }


    function restart() {

        resetState();

        UI.renderWelcome(start);

    }


    // =====================================================
    // 4. START APPLICATION
    // =====================================================

    function start() {

        state.currentStep = "location";

        showLocation();

    }


    // =====================================================
    // 5. LOCATION SELECTION
    // =====================================================

    function showLocation() {

        state.currentStep = "location";


        UI.renderLocation(

            Data.LOCATIONS,

            state.selectedLocation,

            {

                // Select preferred venue.

                select(id) {

                    state.selectedLocation = id;

                    showLocation();

                },


                // Continue to next question.

                continue() {

                    if (!state.selectedLocation) {

                        alert(
                            "Please select your preferred location."
                        );

                        return;

                    }

                    showSeniorQuestion();

                },


                // Return to welcome screen.

                back() {

                    UI.renderWelcome(start);

                }

            }

        );

    }


    // =====================================================
    // 6. QUESTION: ARE YOU A SENIOR?
    // =====================================================

    function showSeniorQuestion() {

        state.currentStep = "senior";


        UI.renderQuestion(

            Data.QUESTIONS.senior,

            {

                answer(answer) {

                    // Senior recommendation.

                    if (answer === true) {

                        state.recommendation =
                            Matcher.getSeniorRecommendation(true);

                        showRecommendation();

                        return;

                    }


                    // Non-senior users continue.

                    showInterestOptions();

                },


                back: showLocation,

                restart

            }

        );

    }


    // =====================================================
    // 7. QUESTION: ASSESSMENT OR GROUP EXERCISE?
    // =====================================================

    function showInterestOptions() {

        state.currentStep = "interest";


        const options = [

            {

                id: "assessment",

                title: "Assessment",

                description:
                    "I want to understand my body, strength or sports performance."

            },

            {

                id: "groupClass",

                title: "Group exercise class",

                description:
                    "I want to participate in a structured group workout."

            }

        ];


        UI.renderChoiceScreen(

            Data.QUESTIONS.interest.question,

            Data.QUESTIONS.interest.description,

            options,

            {

                select(optionId) {

                    if (optionId === "assessment") {

                        showAssessmentOptions();

                    }

                    else if (optionId === "groupClass") {

                        showGroupOptions();

                    }

                },


                back: showSeniorQuestion,

                restart

            }

        );

    }


    // =====================================================
    // 8. ASSESSMENT OPTIONS
    // =====================================================

    function showAssessmentOptions() {

        state.currentStep = "assessment";


        UI.renderChoiceScreen(

            "What would you like to learn more about?",

            "Choose the type of assessment that interests you.",

            Data.ASSESSMENT_OPTIONS,

            {

                select(optionId) {

                    state.recommendation =
                        Matcher.getAssessmentRecommendation(optionId);

                    showRecommendation();

                },


                back: showInterestOptions,

                restart

            }

        );

    }


    // =====================================================
    // 9. GROUP EXERCISE OPTIONS
    // =====================================================

    function showGroupOptions() {

        state.currentStep = "groupClass";


        UI.renderChoiceScreen(

            "What are your fitness goals?",

            "Choose the type of group exercise class you would like to try.",

            Data.GROUP_CLASS_OPTIONS,

            {

                select(optionId) {

                    state.recommendation =
                        Matcher.getGroupRecommendation(optionId);

                    showRecommendation();

                },


                back: showInterestOptions,

                restart

            }

        );

    }


    // =====================================================
    // 10. CHECK WHETHER MANUAL CONFIRMATION IS REQUIRED
    // =====================================================

    function requiresManualAvailabilityCheck(recommendation) {

        if (!recommendation) {

            return false;

        }


        const programmes = recommendation.programmes || [];


        return programmes.some(programme =>

            /strength\s*1|strength\s*2.*foundation/i.test(
                programme
            )

        );

    }


    // =====================================================
    // 11. DISPLAY RECOMMENDATION
    // =====================================================

    function showRecommendation() {

        if (!state.recommendation) {

            showNoRecommendation();

            return;

        }


        // Strength group requires availability confirmation.

        if (
            requiresManualAvailabilityCheck(
                state.recommendation
            )
        ) {

            showStrengthAvailabilityCheck();

            return;

        }


        // Other recommendations display normally.

        displayRecommendation();

    }


    // =====================================================
    // 12. MANUAL STRENGTH AVAILABILITY CHECK
    // =====================================================

    function showStrengthAvailabilityCheck() {

        state.currentStep = "checkingAvailability";


        const location = Data.LOCATIONS.find(

            item => item.id === state.selectedLocation

        );


        if (!location) {

            console.error(
                "Selected location could not be found."
            );

            showLocation();

            return;

        }


        const searchUrl = Matcher.getSearchUrl(

            state.recommendation,

            state.selectedLocation

        );


        // Render the availability confirmation screen.

        UI.renderChoiceScreen(

            "Check programme availability",

            `Please check the ActiveSG listings for ${location.name}. Are either of the recommended strength programmes available?`,

            [

                {

                    id: "available",

                    title: "Yes, at least one is available",

                    description:
                        "I found STRENGTH 1 or STRENGTH 2: FOUNDATION STRENGTH."

                },

                {

                    id: "none",

                    title: "Neither programme is available",

                    description:
                        "I could not find either recommended strength programme."

                }

            ],

            {

                select(optionId) {

                    if (optionId === "available") {

                        displayRecommendation();

                        return;

                    }


                    if (optionId === "none") {

                        showFullyBooked();

                    }

                },


                back: showGroupOptions,

                restart

            }

        );


        // Add ActiveSG search button.

        const screen = document.getElementById("screen");


        if (!screen) {

            console.error(
                "Application screen could not be found."
            );

            return;

        }


        const searchButton = document.createElement("button");

        searchButton.type = "button";

        searchButton.className = "primary-button";

        searchButton.textContent =
            "Open ActiveSG to check";


        searchButton.addEventListener("click", () => {

            window.open(

                searchUrl,

                "_blank",

                "noopener,noreferrer"

            );

        });


        // Place the button before the answer options.

        const choiceContainer = screen.querySelector(
            ".follow-up-options"
        );


        if (choiceContainer) {

            screen.insertBefore(
                searchButton,
                choiceContainer
            );

        }

        else {

            screen.appendChild(searchButton);

        }

    }


    // =====================================================
    // 13. DISPLAY RECOMMENDATION CARD
    // =====================================================

    function displayRecommendation() {

        const location = Data.LOCATIONS.find(

            item => item.id === state.selectedLocation

        );


        if (!location) {

            console.error(
                "Selected location could not be found."
            );

            showLocation();

            return;

        }


        const searchUrl = Matcher.getSearchUrl(

            state.recommendation,

            state.selectedLocation

        );


        state.currentStep = "recommendation";


        UI.renderRecommendation(

            state.recommendation,

            location,

            searchUrl,

            {

                openSearch(url) {

                    window.open(

                        url,

                        "_blank",

                        "noopener,noreferrer"

                    );

                },


                restart

            }

        );

    }


    // =====================================================
    // 14. FULLY BOOKED / UNAVAILABLE SCREEN
    // =====================================================

    function showFullyBooked() {

        state.currentStep = "fullyBooked";


        const location = Data.LOCATIONS.find(

            item => item.id === state.selectedLocation

        );


        const locationName = location
            ? location.name
            : "your selected venue";


        const programmeName =
            "STRENGTH 1 and STRENGTH 2: FOUNDATION STRENGTH";


        if (
            typeof UI.renderFullyBooked !== "function"
        ) {

            console.error(
                "renderFullyBooked() is missing from ui-renderer.js."
            );

            return;

        }


        UI.renderFullyBooked(

            `${programmeName} at ${locationName}`,

            {

                openSearch() {

                    const searchUrl = Matcher.getSearchUrl(

                        state.recommendation,

                        state.selectedLocation

                    );


                    window.open(

                        searchUrl,

                        "_blank",

                        "noopener,noreferrer"

                    );

                },


                restart

            }

        );

    }


    // =====================================================
    // 15. NO RECOMMENDATION SCREEN
    // =====================================================

    function showNoRecommendation() {

        state.currentStep = "noRecommendation";


        UI.renderNoRecommendation(

            {

                openSearch() {

                    window.open(

                        Data.CONFIG.ACTIVESG_BASE_URL,

                        "_blank",

                        "noopener,noreferrer"

                    );

                },


                restart

            }

        );

    }


    // =====================================================
    // 16. INITIALISE APPLICATION
    // =====================================================

    function initialise() {

        console.log(
            "ActiveSG EasyFind initialised successfully."
        );

        UI.renderWelcome(start);

    }


    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialise,

            { once: true }

        );

    }

    else {

        initialise();

    }


})();
