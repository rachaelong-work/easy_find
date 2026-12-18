
'use strict';

/* ==========================================
   ACTIVE SG EASYFIND
   APPLICATION CONTROLLER
========================================== */

(function () {

    const DATA = window.EasyFindData;

    const MATCHER = window.EasyFindMatcher;

    const SERVICE = window.EasyFindService;

    const UI = window.EasyFindUI;


    /* ======================================
       1. APPLICATION STATE
    ====================================== */

    const state = {

        step: 0,

        lab: null,

        locationName: '',

        category: null,

        version: null,

        term: '',

        request: 0

    };


    const screen = document.querySelector('#screen');


    /* ======================================
       2. NAVIGATION
    ====================================== */

    function navigate(step) {

        state.request++;

        state.step = step;

        render();

    }


    /* ======================================
       3. RESET APPLICATION
    ====================================== */

    function resetApplication() {

        state.lab = null;

        state.locationName = '';

        state.category = null;

        state.version = null;

        state.term = '';

        navigate(0);

    }


    /* ======================================
       4. SELECT LOCATION
    ====================================== */

    function selectLocation(locationId) {

        const location = DATA.LOCATIONS.find(

            item => item.id === locationId

        );


        if (!location) return;


        state.lab = location.id;

        state.locationName = location.name;

        navigate(2);

    }


    /* ======================================
       5. SELECT CATEGORY
    ====================================== */

    function selectCategory(categoryId, version = null) {

        const category = MATCHER.getCategory(categoryId);


        if (!category) return;


        state.category = categoryId;

        state.version = version;

        navigate(3);

    }


    /* ======================================
       6. SEARCH BY CLASS NAME
    ====================================== */

    function updateTerm(value) {

        state.term = value;

    }


    function getSearchMatch() {

        return MATCHER.identifyClass(state.term);

    }


    function isSearchValid() {

        return getSearchMatch() !== null;

    }


    function getSearchHint() {

        const match = getSearchMatch();


        if (!match) {

            return 'Try CALM, STRENGTH, PERFORM, MANAGE or Assessment.';

        }


        const category = MATCHER.getCategory(

            match.category

        );


        if (match.version) {

            return `Recognised: ${match.category.toUpperCase()} ${match.version}.0`;

        }


        return `Recognised: ${category.name}`;

    }


    function searchClass() {

        const match = getSearchMatch();


        if (!match) return;


        selectCategory(

            match.category,

            match.version

        );

    }


    /* ======================================
       7. BUILD SELECTION
    ====================================== */

    function getSelection() {

        return {

            lab: state.lab,

            category: state.category,

            version: state.version

        };

    }


    /* ======================================
       8. LOAD MATCHING CLASSES
    ====================================== */

    async function loadResults() {

        const request = state.request;


        UI.renderLoading(screen);


        try {

            const result = await SERVICE.findMatchingClasses(

                getSelection()

            );


            // Ignore outdated requests

            if (request !== state.request) {

                return;

            }


            if (!result.connected) {

                UI.renderResultHeading(screen, state);

                UI.renderFallback(

                    screen,

                    state,

                    SERVICE

                );

                return;

            }


            UI.renderResults(

                screen,

                state,

                result.programmes,

                SERVICE,

                {

                    register: registerProgramme

                }

            );

        }


        catch (error) {

            if (request !== state.request) {

                return;

            }


            console.error(

                'Unable to load programme information:',

                error

            );


            UI.renderResultHeading(screen, state);

            UI.renderFallback(

                screen,

                state,

                SERVICE

            );

        }

    }


    /* ======================================
       9. REGISTER FOR PROGRAMME
    ====================================== */

    async function registerProgramme(programme, button) {

        if (button.disabled) return;


        button.disabled = true;

        button.textContent = 'Checking availability…';


        try {

            const result = await SERVICE.verifyProgramme(

                programme,

                getSelection()

            );


            if (result.verified) {

                window.location.assign(result.url);

                return;

            }


            button.disabled = false;

            button.textContent = 'Class no longer verified';


            alert(

                result.reason ||

                'This class is no longer available. Please try again.'

            );

        }


        catch (error) {

            console.error(

                'Registration verification failed:',

                error

            );


            button.disabled = false;

            button.textContent = 'Unable to verify. Try again.';


        }

    }


    /* ======================================
       10. RENDER APPLICATION
    ====================================== */

    function render() {

        switch (state.step) {


            // Welcome screen

            case 0:

                UI.renderWelcome(

                    screen,

                    {

                        start: () => navigate(1)

                    }

                );

                break;



            // Location selection

            case 1:

                UI.renderLocations(

                    screen,

                    state,

                    {

                        selectLocation,

                        back: () => navigate(0)

                    }

                );

                break;



            // Category selection

            case 2:

                UI.renderCategories(

                    screen,

                    state,

                    {

                        selectCategory,

                        updateTerm,

                        searchClass,

                        isSearchValid,

                        getSearchHint,

                        back: () => navigate(1)

                    }

                );

                break;



            // Matching results

            case 3:

                loadResults();

                break;



            default:

                resetApplication();

        }

    }


    /* ======================================
       11. INITIALISE APPLICATION
    ====================================== */

    function initialise() {

        if (!screen) {

            console.error(

                'Application screen element not found.'

            );

            return;

        }


        render();

    }


    /* ======================================
       12. START APPLICATION
    ====================================== */

    initialise();

})();
