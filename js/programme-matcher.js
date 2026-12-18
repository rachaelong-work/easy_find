
'use strict';

/* ==========================================
   ACTIVE SG EASYFIND
   PROGRAMME MATCHER
========================================== */

(function () {

    const DATA = window.EasyFindData;


    /* ======================================
       1. NORMALISE TEXT
    ====================================== */

    function normalize(value) {

        return String(value ?? '')

            .toLowerCase()

            .replace(/[–—-]/g, ' ')

            .replace(/\s+/g, ' ')

            .trim();

    }


    /* ======================================
       2. IDENTIFY LOCATION
    ====================================== */

    function getLocationId(value) {

        const text = normalize(value);

        const cleaned = text

            .replace(/\s*\([^)]*away\)\s*$/, '')

            .replace(/^\(prog\)\s*/, '')

            .replace(/\s*@\s*/g, '@');


        const aliases = {

            'active health lab heartbeat@bedok': 'bedok',

            'active health lab our tampines hub': 'tampines',

            'heartbeat@bedok': 'bedok',

            'our tampines hub': 'tampines'

        };


        return aliases[cleaned] || null;

    }


    /* ======================================
       3. IDENTIFY ASSESSMENTS
    ====================================== */

    function isAssessment(value) {

        const text = normalize(value);

        return (

            /assessment\s*(?:&|and)\s*check\s*in/.test(text)

            ||

            /\bbody composition\b/.test(text)

        );

    }


    /* ======================================
       4. IDENTIFY PROGRAMME VERSION
    ====================================== */

    function getVersion(value, family) {

        const text = normalize(value);

        const pattern = new RegExp(

            '\\b' +
            family +
            '\\s*([12])(?:\\.0)?(?![\\d.])',

            'i'

        );

        const match = text.match(pattern);

        return match ? match[1] : null;

    }


    /* ======================================
       5. MATCH PROGRAMME CATEGORY
    ====================================== */

    function matchesProgramme(name, category, version = null) {

        const text = normalize(name);


        switch (category) {


            case 'calm': {

                const foundVersion =
                    getVersion(text, 'calm');

                return (

                    foundVersion !== null

                    &&

                    (!version || foundVersion === version)

                );

            }


            case 'strength': {

                if (isAssessment(text)) {
                    return false;
                }

                const foundVersion =
                    getVersion(text, 'strength');

                return (

                    foundVersion !== null

                    &&

                    (!version || foundVersion === version)

                );

            }


            case 'perform': {

                if (isAssessment(text)) {
                    return false;
                }

                const foundVersion =
                    getVersion(text, 'perform');

                return (

                    foundVersion !== null

                    &&

                    (!version || foundVersion === version)

                );

            }


            case 'manage': {

                return (

                    /\bmanage\b/.test(text)

                    ||

                    /\bhigh\s*3\b/.test(text)

                    ||

                    /post\s*knee/.test(text)

                    ||

                    /knee\s*rehabilitation/.test(text)

                );

            }


            case 'assess': {

                return isAssessment(text);

            }


            default:

                return false;

        }

    }


    /* ======================================
       6. IDENTIFY CLASS FROM SEARCH INPUT
    ====================================== */

    function identifyClass(value) {

        const text = normalize(value);

        if (!text) return null;


        let category = null;


        if (

            /\bassessment\b/.test(text)

            ||

            /check\s*in/.test(text)

            ||

            /\bbody composition\b/.test(text)

        ) {

            category = 'assess';

        }

        else if (

            /\bcalm\b/.test(text)

            ||

            /combat age related loss of muscle/.test(text)

            ||

            /\bsenior\b/.test(text)

        ) {

            category = 'calm';

        }

        else if (

            /\bstrength\b/.test(text)

            ||

            /muscle building/.test(text)

        ) {

            category = 'strength';

        }

        else if (

            /\bperform\b/.test(text)

            ||

            /high intensity/.test(text)

        ) {

            category = 'perform';

        }

        else if (

            /\bmanage\b/.test(text)

            ||

            /\bhigh\s*3\b/.test(text)

            ||

            /\bknee\b/.test(text)

        ) {

            category = 'manage';

        }


        if (!category) return null;


        let version = null;


        if (

            category === 'calm'

            ||

            category === 'strength'

            ||

            category === 'perform'

        ) {

            version = getVersion(text, category);

        }


        return {

            category,

            version

        };

    }


    /* ======================================
       7. MATCH CATEGORY DATA
    ====================================== */

    function getCategory(id) {

        return DATA.CATEGORIES.find(

            category => category.id === id

        ) || null;

    }


    /* ======================================
       8. EXPORT MATCHER
    ====================================== */

    window.EasyFindMatcher = Object.freeze({

        normalize,

        getLocationId,

        isAssessment,

        getVersion,

        matchesProgramme,

        identifyClass,

        getCategory

    });

})();
