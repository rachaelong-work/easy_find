
'use strict';

/* ==========================================
   ACTIVE SG EASYFIND
   PROGRAMME DATA
========================================== */

(function () {

    const BASE_URL = 'https://activesg.gov.sg/programmes';

    const ACTIVITY_ID = 'QUgkH9BeTmgcWHQAWzm56';

    const POSTAL_CODE = '469662';


    /* ======================================
       1. AVAILABLE LOCATIONS
    ====================================== */

    const LOCATIONS = [

        {
            id: 'bedok',
            name: 'Heartbeat@Bedok',
            address: '11 Bedok North Street 1'
        },

        {
            id: 'tampines',
            name: 'Our Tampines Hub',
            address: '1 Tampines Walk'
        }

    ];


    /* ======================================
       2. PROGRAMME CATEGORIES
    ====================================== */

    const CATEGORIES = [

        {
            id: 'calm',

            name: 'Senior-friendly exercise',

            description:
                'CALM 1 and CALM 2',

            keywords: [
                'calm'
            ],

            icon: '🌿'
        },

        {
            id: 'strength',

            name: 'Build my strength',

            description:
                'STRENGTH 1.0 and 2.0 workouts',

            keywords: [
                'strength'
            ],

            icon: '💪'
        },

        {
            id: 'perform',

            name: 'High-intensity workout',

            description:
                'PERFORM 1.0 and 2.0 workouts',

            keywords: [
                'perform'
            ],

            icon: '🏃'
        },

        {
            id: 'manage',

            name: 'Manage my health condition',

            description:
                'High 3, post-knee rehabilitation and other MANAGE programmes',

            keywords: [
                'manage'
            ],

            icon: '❤️'
        },

        {
            id: 'assess',

            name: 'Understand my body better',

            description:
                'Body Composition and Assessment & Check-in',

            keywords: [
                'body composition',
                'assessment',
                'check-in'
            ],

            icon: '📊'
        }

    ];


    /* ======================================
       3. APPLICATION CONFIGURATION
    ====================================== */

    const CONFIG = {

        BASE_URL,

        ACTIVITY_ID,

        POSTAL_CODE,

        // Leave blank until an approved public
        // programme JSON endpoint is available.

        DATA_ENDPOINT: '',

        // Live data must have been checked recently.

        MAX_DATA_AGE_MS: 60000,

        TIME_ZONE: 'Asia/Singapore'

    };


    /* ======================================
       4. EXPORT DATA
    ====================================== */

    window.EasyFindData = Object.freeze({

        CONFIG,

        LOCATIONS,

        CATEGORIES

    });

})();
