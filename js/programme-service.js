
'use strict';

/* ==========================================
   ACTIVE SG EASYFIND
   PROGRAMME SERVICE
========================================== */

(function () {

    const DATA = window.EasyFindData;

    const MATCHER = window.EasyFindMatcher;

    const CONFIG = DATA.CONFIG;


    /* ======================================
       1. CHECK AVAILABLE SLOTS
    ====================================== */

    function getAvailableSlots(value) {

        const match = String(value ?? '').match(

            /^\s*(\d+)\s*\/\s*(\d+)\s+available\s*$/i

        );


        if (!match) return 0;


        const available = Number(match[1]);

        const total = Number(match[2]);


        if (

            available < 0

            ||

            total < 0

            ||

            available > total

        ) {

            return 0;

        }


        return available;

    }


    /* ======================================
       2. VALIDATE ACTIVE SG URL
    ====================================== */

    function getDirectUrl(value) {

        try {

            const url = new URL(

                value,

                CONFIG.BASE_URL

            );


            if (

                url.origin !== 'https://activesg.gov.sg'

            ) {

                return null;

            }


            if (

                !/^\/programmes\/[^/]+\/?$/.test(url.pathname)

            ) {

                return null;

            }


            return url.href;

        }

        catch {

            return null;

        }

    }


    /* ======================================
       3. GENERATE SEARCH URL
    ====================================== */

    function getSearchUrl(keyword) {

        const url = new URL(CONFIG.BASE_URL);


        url.searchParams.set(

            'activity-ids',

            CONFIG.ACTIVITY_ID

        );


        url.searchParams.set(

            'keywords',

            keyword

        );


        url.searchParams.set(

            'postal-code',

            CONFIG.POSTAL_CODE

        );


        return url.href;

    }


    /* ======================================
       4. FETCH PROGRAMME DATA
    ====================================== */

    async function fetchProgrammeData() {

        if (!CONFIG.DATA_ENDPOINT) {

            return {

                connected: false,

                records: []

            };

        }


        const response = await fetch(

            CONFIG.DATA_ENDPOINT,

            {

                method: 'GET',

                cache: 'no-store',

                credentials: 'omit',

                headers: {

                    'Accept': 'application/json'

                }

            }

        );


        if (!response.ok) {

            throw new Error(

                'Unable to retrieve programme information.'

            );

        }


        const records = await response.json();


        if (!Array.isArray(records)) {

            throw new Error(

                'Invalid programme data format.'

            );

        }


        return {

            connected: true,

            records

        };

    }


    /* ======================================
       5. VALIDATE PROGRAMME RECORD
    ====================================== */

    function isEligible(programme, selection, now = Date.now()) {

        if (!programme || typeof programme !== 'object') {

            return false;

        }


        // Only Active Health programmes

        if (programme.activity !== 'Active Health') {

            return false;

        }


        // Check selected location

        if (

            MATCHER.getLocationId(programme.venue)

            !== selection.lab

        ) {

            return false;

        }


        // Check programme category and version

        if (

            !MATCHER.matchesProgramme(

                programme.name,

                selection.category,

                selection.version

            )

        ) {

            return false;

        }


        // Check available slots

        if (

            getAvailableSlots(programme.availability) <= 0

        ) {

            return false;

        }


        // Check registration status

        if (programme.registrationOpen === false) {

            return false;

        }


        // Check data timestamp

        const checkedAt = Date.parse(programme.checkedAt);


        if (!Number.isFinite(checkedAt)) {

            return false;

        }


        if (checkedAt > now) {

            return false;

        }


        if (

            now - checkedAt > CONFIG.MAX_DATA_AGE_MS

        ) {

            return false;

        }


        // Check class start date

        const start = Date.parse(programme.start);


        if (!Number.isFinite(start) || start <= now) {

            return false;

        }


        // Only accept valid ActiveSG detail URLs

        if (!getDirectUrl(programme.url)) {

            return false;

        }


        return true;

    }


    /* ======================================
       6. FIND MATCHING CLASSES
    ====================================== */

    async function findMatchingClasses(selection) {

        const result = await fetchProgrammeData();


        if (!result.connected) {

            return {

                connected: false,

                programmes: []

            };

        }


        const now = Date.now();


        const matches = result.records

            .filter(programme =>

                isEligible(programme, selection, now)

            )

            .sort((a, b) =>

                Date.parse(a.start) - Date.parse(b.start)

            );


        // Remove duplicate registration URLs

        const unique = new Map();


        matches.forEach(programme => {

            const url = getDirectUrl(programme.url);

            if (!unique.has(url)) {

                unique.set(url, programme);

            }

        });


        return {

            connected: true,

            programmes: Array.from(unique.values())

        };

    }


    /* ======================================
       7. RECHECK CLASS BEFORE REGISTRATION
    ====================================== */

    async function verifyProgramme(programme, selection) {

        const result = await fetchProgrammeData();


        if (!result.connected) {

            return {

                verified: false,

                reason: 'Live data is unavailable.'

            };

        }


        const current = result.records.find(item => {

            return (

                getDirectUrl(item.url)

                ===

                getDirectUrl(programme.url)

                &&

                isEligible(item, selection)

            );

        });


        if (!current) {

            return {

                verified: false,

                reason: 'This class is no longer verified or available.'

            };

        }


        return {

            verified: true,

            url: getDirectUrl(current.url)

        };

    }


    /* ======================================
       8. EXPORT SERVICE
    ====================================== */

    window.EasyFindService = Object.freeze({

        getAvailableSlots,

        getDirectUrl,

        getSearchUrl,

        fetchProgrammeData,

        isEligible,

        findMatchingClasses,

        verifyProgramme

    });

})();
