
/* =========================================================
   EASYFIND - APPLICATION CONTROLLER
========================================================= */

(() => {
    const Data = window.EasyFindData;
    const Matcher = window.EasyFindMatcher;
    const UI = window.EasyFindUI;

    const state = {
        answers: {},
        currentQuestionIndex: 0,
        recommendation: null,
        selectedLocation: null
    };

    function resetState() {
        state.answers = {};
        state.currentQuestionIndex = 0;
        state.recommendation = null;
        state.selectedLocation = null;
    }

    function start() {
        resetState();
        showLocation();
    }

    function showLocation() {
        UI.renderLocation(
            Data.LOCATIONS,
            state.selectedLocation,
            {
                select: id => {
                    state.selectedLocation = id;
                    showLocation();
                },

                continue: () => {
                    if (!state.selectedLocation) {
                        alert("Please select your preferred location.");
                        return;
                    }

                    showQuestion();
                },

                back: () => UI.renderWelcome(start)
            }
        );
    }

    function showQuestion() {
        const questions = Data.QUESTIONS;
        const question = questions[state.currentQuestionIndex];

        if (!question) {
            showNoRecommendation();
            return;
        }

        UI.renderQuestion(
            question,
            state.currentQuestionIndex + 1,
            questions.length,
            {
                answer: handleAnswer,
                back: goBack,
                restart: () => {
                    resetState();
                    UI.renderWelcome(start);
                }
            }
        );
    }

    function handleAnswer(answer) {
        const question = Data.QUESTIONS[state.currentQuestionIndex];

        state.answers[question.id] = answer;

        // A Yes answer immediately checks for the highest-priority match.
        if (answer === true) {
            state.recommendation = Matcher.getRecommendation(state.answers);

            if (state.recommendation) {
                showRecommendation();
                return;
            }
        }

        // Skip strength for seniors, as CALM is the priority recommendation.
        if (question.id === "senior" && answer === true) {
            showRecommendation();
            return;
        }

        state.currentQuestionIndex++;

        if (state.currentQuestionIndex >= Data.QUESTIONS.length) {
            showNoRecommendation();
            return;
        }

        showQuestion();
    }

    function goBack() {
        if (state.currentQuestionIndex > 0) {
            state.currentQuestionIndex--;
            delete state.answers[
                Data.QUESTIONS[state.currentQuestionIndex].id
            ];
        } else {
            showLocation();
            return;
        }

        showQuestion();
    }

    function showRecommendation() {
        const recommendation =
            state.recommendation ||
            Matcher.getRecommendation(state.answers);

        if (!recommendation) {
            showNoRecommendation();
            return;
        }

        const location = Data.LOCATIONS.find(
            item => item.id === state.selectedLocation
        );

        const searchUrl = Matcher.getSearchUrl(
            recommendation,
            state.selectedLocation
        );

        UI.renderRecommendation(
            recommendation,
            location,
            searchUrl,
            {
                openSearch: url => window.open(
                    url,
                    "_blank",
                    "noopener,noreferrer"
                ),

                restart: () => {
                    resetState();
                    UI.renderWelcome(start);
                }
            }
        );
    }

    function showNoRecommendation() {
        const location = Data.LOCATIONS.find(
            item => item.id === state.selectedLocation
        );

        UI.renderNoRecommendation(location, {
            restart: () => {
                resetState();
                UI.renderWelcome(start);
            }
        });
    }

    function initialise() {
        UI.renderWelcome(start);
    }

    document.addEventListener("DOMContentLoaded", initialise);
})();
