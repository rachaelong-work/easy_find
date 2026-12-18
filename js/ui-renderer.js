
'use strict';

/* ==========================================
   ACTIVE SG EASYFIND
   UI RENDERER
========================================== */

(function () {

    const DATA = window.EasyFindData;


    /* ======================================
       1. ELEMENT CREATION
    ====================================== */

    function createElement(tag, text, className = '') {

        const element = document.createElement(tag);


        if (text !== undefined && text !== null) {

            element.textContent = text;

        }


        if (className) {

            element.className = className;

        }


        return element;

    }


    /* ======================================
       2. APPEND ELEMENT
    ====================================== */

    function append(parent, tag, text, className = '') {

        const element = createElement(

            tag,

            text,

            className

        );


        parent.appendChild(element);


        return element;

    }


    /* ======================================
       3. CREATE BUTTON
    ====================================== */

    function createButton(text, callback, className = '', description = '') {

        const button = createElement(

            'button',

            undefined,

            className

        );


        button.type = 'button';


        button.appendChild(

            createElement('span', text)

        );


        if (description) {

            button.appendChild(

                createElement(

                    'small',

                    description,

                    'button-description'

                )

            );

        }


        button.addEventListener('click', callback);


        return button;

    }


    /* ======================================
       4. PAGE HEADING
    ====================================== */

    function renderHeading(screen, text) {

        const heading = append(

            screen,

            'h2',

            text,

            'screen-heading'

        );


        heading.id = 'heading';

        heading.tabIndex = -1;

        heading.focus();

    }


    /* ======================================
       5. CLEAR SCREEN
    ====================================== */

    function clearScreen(screen) {

        screen.replaceChildren();

    }


    /* ======================================
       6. WELCOME SCREEN
    ====================================== */

    function renderWelcome(screen, actions) {

        clearScreen(screen);


        const container = append(

            screen,

            'div',

            undefined,

            'welcome-container'

        );


        append(

            container,

            'p',

            'YOUR ACTIVE HEALTH JOURNEY STARTS HERE',

            'eyebrow'

        );


        append(

            container,

            'h2',

            "Let's get active together!",

            'welcome-heading'

        );


        append(

            container,

            'p',

            'Answer 2 simple questions to find a class that suits you.',

            'welcome-description'

        );


        const visual = append(

            container,

            'div',

            undefined,

            'welcome-visual'

        );


        append(

            visual,

            'span',

            '🏃',

            'visual-icon'

        );


        append(

            visual,

            'span',

            '💪',

            'visual-icon'

        );


        append(

            visual,

            'span',

            '🌿',

            'visual-icon'

        );


        container.appendChild(

            createButton(

                'Find a class for me →',

                actions.start,

                'primary-button'

            )

        );


        append(

            container,

            'p',

            'Quick · Simple · No account required',

            'muted-text'

        );

    }


    /* ======================================
       7. PROGRESS INDICATOR
    ====================================== */

    function renderProgress(screen, current) {

        append(

            screen,

            'p',

            `QUESTION ${current} OF 2`,

            'progress-label'

        );


        const track = append(

            screen,

            'div',

            undefined,

            'progress-track'

        );


        const fill = append(

            track,

            'div',

            undefined,

            'progress-fill'

        );


        fill.style.width = `${current * 50}%`;


        track.setAttribute(

            'role',

            'progressbar'

        );


        track.setAttribute(

            'aria-valuenow',

            String(current)

        );


        track.setAttribute(

            'aria-valuemin',

            '0'

        );


        track.setAttribute(

            'aria-valuemax',

            '2'

        );

    }


    /* ======================================
       8. LOCATION SELECTION
    ====================================== */

    function renderLocations(screen, state, actions) {

        clearScreen(screen);


        const container = append(

            screen,

            'div',

            undefined,

            'question-container'

        );


        renderProgress(container, 1);


        append(

            container,

            'p',

            'CHOOSE YOUR PREFERRED LOCATION',

            'eyebrow'

        );


        renderHeading(

            container,

            'Where would you like to exercise?'

        );


        append(

            container,

            'p',

            'Select the Active Health Lab that is most convenient for you.',

            'question-description'

        );


        const grid = append(

            container,

            'div',

            undefined,

            'choice-grid'

        );


        DATA.LOCATIONS.forEach(location => {

            const selected = state.lab === location.id;


            const button = createButton(

                location.name,

                () => actions.selectLocation(location.id),

                selected ? 'choice selected' : 'choice',

                location.address

            );


            button.setAttribute(

                'aria-pressed',

                String(selected)

            );


            grid.appendChild(button);

        });


        container.appendChild(

            createButton(

                '← Back',

                actions.back,

                'secondary-button'

            )

        );

    }


    /* ======================================
       9. CATEGORY SELECTION
    ====================================== */

    function renderCategories(screen, state, actions) {

        clearScreen(screen);


        const container = append(

            screen,

            'div',

            undefined,

            'question-container'

        );


        renderProgress(container, 2);


        append(

            container,

            'p',

            'CHOOSE YOUR PREFERRED CLASS',

            'eyebrow'

        );


        renderHeading(

            container,

            'What kind of class are you looking for?'

        );


        append(

            container,

            'p',

            state.locationName,

            'selected-location'

        );


        append(

            container,

            'p',

            'Choose a category or search for a specific class name.',

            'question-description'

        );


        /* Class-name search */

        const searchSection = append(

            container,

            'div',

            undefined,

            'search-section'

        );


        const label = append(

            searchSection,

            'label',

            'Already know your class name?',

            'search-label'

        );


       // Search input container
const searchInputGroup = append(
    searchSection,
    'div',
    undefined,
    'search-input-group'
);


// Class name input
const input = append(
    searchInputGroup,
    'input'
);

input.type = 'text';
input.id = 'class-search';
input.placeholder = 'e.g. CALM 1, STRENGTH 1.0';
input.value = state.term;


// Backspace / clear button
const clearButton = createButton(
    '⌫',
    () => {
        input.value = '';

        actions.updateTerm('');

        searchButton.disabled = true;

        hint.textContent = '';

        input.focus();
    },
    'clear-search-button'
);

clearButton.setAttribute(
    'aria-label',
    'Clear search'
);

searchInputGroup.appendChild(clearButton);

        label.htmlFor = input.id;


        input.setAttribute(

            'autocomplete',

            'off'

        );


        const hint = append(

            searchSection,

            'p',

            '',

            'search-hint'

        );


        hint.setAttribute(

            'aria-live',

            'polite'

        );


        const searchButton = createButton(

            'Find my class →',

            actions.searchClass,

            'primary-button'

        );


        searchButton.disabled = true;


        searchSection.appendChild(searchButton);


        function updateSearch() {

            actions.updateTerm(input.value);

            searchButton.disabled = !actions.isSearchValid();


            hint.textContent = input.value.trim()

                ? actions.getSearchHint()

                : '';

        }


        input.addEventListener('input', updateSearch);


        input.addEventListener('keydown', event => {

            if (

                event.key === 'Enter'

                &&

                !searchButton.disabled

            ) {

                actions.searchClass();

            }

        });


        /* Category selection */

        append(

            container,

            'p',

            'Or choose a type of class:',

            'category-intro'

        );


        const grid = append(

            container,

            'div',

            undefined,

            'choice-grid'

        );


        DATA.CATEGORIES.forEach(category => {

            const button = createButton(

                `${category.icon}  ${category.name}`,

                () => actions.selectCategory(category.id),

                'choice',

                category.description

            );


            grid.appendChild(button);

        });


        container.appendChild(

            createButton(

                '← Change location',

                actions.back,

                'secondary-button'

            )

        );

    }


    /* ======================================
       10. RESULT HEADING
    ====================================== */

    function renderResultHeading(screen, state) {

        append(

            screen,

            'p',

            'YOUR CLASS MATCHES',

            'eyebrow'

        );


        renderHeading(

            screen,

            'Your matching classes'

        );


        const category = DATA.CATEGORIES.find(

            item => item.id === state.category

        );


        const version = state.version

            ? ` · ${state.version}.0`

            : '';


        append(

            screen,

            'p',

            `${state.locationName} · ${category.name}${version}`,

            'result-context'

        );

    }


    /* ======================================
       11. FALLBACK RESULTS
    ====================================== */

    function renderFallback(screen, state, service) {

        const container = append(

            screen,

            'div',

            undefined,

            'results-container'

        );


        append(

            container,

            'p',

            'Live availability is not connected yet.',

            'notice'

        );


        append(

            container,

            'p',

            'No bookable classes can currently be verified through EasyFind. You can search the official ActiveSG programme listings below. Check the venue, schedule and remaining slots before registering.',

            'result-description'

        );


        const category = DATA.CATEGORIES.find(

            item => item.id === state.category

        );


        category.keywords.forEach(keyword => {

            const link = append(

                container,

                'a',

                `Search ActiveSG: ${keyword}`,

                'action-link'

            );


            link.href = service.getSearchUrl(keyword);

            link.target = '_blank';

            link.rel = 'noopener noreferrer';

        });

    }


    /* ======================================
       12. CLASS RESULT CARD
    ====================================== */

    function renderProgrammeCard(

        parent,

        programme,

        state,

        service,

        actions

    ) {

        const card = append(

            parent,

            'article',

            undefined,

            'programme-card'

        );


        append(

            card,

            'h3',

            programme.name,

            'programme-name'

        );


        append(

            card,

            'p',

            state.locationName,

            'programme-venue'

        );


        const date = new Date(programme.start);


        append(

            card,

            'p',

            date.toLocaleString('en-SG', {

                timeZone: DATA.CONFIG.TIME_ZONE,

                dateStyle: 'full',

                timeStyle: 'short'

            }),

            'programme-date'

        );


        if (programme.time) {

            append(

                card,

                'p',

                programme.time,

                'programme-detail'

            );

        }


        if (programme.fee != null) {

            append(

                card,

                'p',

                String(programme.fee),

                'programme-detail'

            );

        }


        if (programme.sessions != null) {

            append(

                card,

                'p',

                `${programme.sessions} sessions`,

                'programme-detail'

            );

        }


        append(

            card,

            'p',

            `${service.getAvailableSlots(programme.availability)} slots available`,

            'available-label'

        );


        const button = createButton(

            'Sign me up! →',

            () => actions.register(programme, button),

            'primary-button'

        );


        card.appendChild(button);

    }


    /* ======================================
       13. MATCHING RESULTS
    ====================================== */

    function renderResults(

        screen,

        state,

        programmes,

        service,

        actions

    ) {

        clearScreen(screen);


        renderResultHeading(screen, state);


        const container = append(

            screen,

            'div',

            undefined,

            'results-container'

        );


        append(

            container,

            'p',

            `${programmes.length} verified matching classes · Earliest first`,

            'result-count'

        );


        programmes.forEach(programme => {

            renderProgrammeCard(

                container,

                programme,

                state,

                service,

                actions

            );

        });


        if (!programmes.length) {

            append(

                container,

                'p',

                'No currently verified matching classes. Try again later or change your choices.',

                'notice'

            );

        }

    }


    /* ======================================
       14. RESULT LOADING
    ====================================== */

    function renderLoading(screen) {

        clearScreen(screen);


        append(

            screen,

            'p',

            'Checking current class availability…',

            'loading-message'

        );

    }


    /* ======================================
       15. GENERAL ERROR
    ====================================== */

    function renderError(screen, message) {

        clearScreen(screen);


        append(

            screen,

            'h2',

            'Something went wrong.'

        );


        append(

            screen,

            'p',

            message,

            'notice'

        );

    }


    /* ======================================
       16. EXPORT RENDERER
    ====================================== */

    window.EasyFindUI = Object.freeze({

        renderWelcome,

        renderLocations,

        renderCategories,

        renderResultHeading,

        renderFallback,

        renderResults,

        renderLoading,

        renderError

    });

})();
