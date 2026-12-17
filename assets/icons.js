/* Iconos de trazo, fondo transparente. El color lo hereda la interfaz. */
(function () {
    const PATHS = {
        tuner: `
            <path d="M24 14v18M40 14v18"/>
            <path d="M24 32c0 8 16 8 16 0"/>
            <path d="M32 40v14"/>
            <path d="M26 54h12"/>
        `,
        instruments: `
            <rect x="10" y="14" width="18" height="16" rx="3"/>
            <rect x="36" y="14" width="18" height="16" rx="3"/>
            <rect x="10" y="36" width="18" height="16" rx="3"/>
            <rect x="36" y="36" width="18" height="16" rx="3"/>
        `,
        settings: `
            <circle cx="32" cy="32" r="6"/>
            <path d="M32 12v4M32 48v4M12 32h4M48 32h4M17.8 17.8l2.8 2.8M43.4 43.4l2.8 2.8M46.2 17.8l-2.8 2.8M20.6 43.4l-2.8 2.8"/>
        `,
        sun: `
            <circle cx="32" cy="32" r="8"/>
            <path d="M32 12v5M32 47v5M12 32h5M47 32h5M17.6 17.6l3.5 3.5M42.9 42.9l3.5 3.5M46.4 17.6l-3.5 3.5M21.1 42.9l-3.5 3.5"/>
        `,
        moon: `
            <path d="M36 14a16 16 0 1 0 12 26 13 13 0 0 1-12-26z"/>
        `,
        mic: `
            <rect x="25" y="10" width="14" height="24" rx="7"/>
            <path d="M18 30a14 14 0 0 0 28 0"/>
            <path d="M32 44v8M26 52h12"/>
        `,
        stop: `
            <rect x="20" y="20" width="24" height="24" rx="4"/>
        `,
        guitar: `
            <path d="M26 7h12v12H26z"/>
            <path d="M22 10h4M22 13h4M22 16h4M38 10h4M38 13h4M38 16h4"/>
            <path d="M29 19h6v12h-6z"/>
            <path d="M29 23h6M29 27h6"/>
            <path d="M32 31c-5.2 0-9 2-11 5-4.2-.2-8 2.4-8 6.8 0 2.5 1.5 4.6 3.8 5.6-1.8 1.7-2.8 4-2.8 6.6C14 60.4 22 63 32 63s18-2.6 18-8c0-2.6-1-4.9-2.8-6.6 2.3-1 3.8-3.1 3.8-5.6 0-4.4-3.8-7-8-6.8-2-3-5.8-5-11-5z"/>
            <circle cx="32" cy="49" r="4.2"/>
            <path d="M27 56.5h10"/>
            <path d="M31 9v48M33 9v48"/>
        `,
        bass: `
            <path d="M28 4h10l5 3.2V15H28z"/>
            <path d="M43 6.2h5M43 9h5M43 11.8h5M43 14.4h4"/>
            <path d="M30.5 15h6V36h-6z"/>
            <path d="M30 36h10c7 2 12 7 13 13 1 6-3 12-12 13H25c-8 1-14-3-15-10-1-6 2-11 8-14l12-2z"/>
            <path d="M27 46h12M27 52h12"/>
            <path d="M32 6v52M35 6v52"/>
        `,
        ukulele: `
            <path d="M27 12h10v9H27z"/>
            <path d="M24 14.5h3M24 18h3M37 14.5h3M37 18h3"/>
            <path d="M29.5 21h5v8h-5z"/>
            <path d="M32 29c-10 0-18 7-18 17.5S22 62 32 62s18-6 18-15.5S42 29 32 29z"/>
            <circle cx="32" cy="47" r="5"/>
            <path d="M27 55h10"/>
            <path d="M31 14v42M33 14v42"/>
        `,
        banjo: `
            <path d="M29 5h6v6h-6z"/>
            <path d="M26 7h3M35 7h3"/>
            <path d="M30 11h4v16h-4z"/>
            <circle cx="32" cy="43" r="17"/>
            <circle cx="32" cy="43" r="11"/>
            <circle cx="20" cy="34" r="1.15" fill="currentColor" stroke="none"/>
            <circle cx="18" cy="43" r="1.15" fill="currentColor" stroke="none"/>
            <circle cx="20" cy="52" r="1.15" fill="currentColor" stroke="none"/>
            <circle cx="32" cy="57" r="1.15" fill="currentColor" stroke="none"/>
            <circle cx="44" cy="52" r="1.15" fill="currentColor" stroke="none"/>
            <circle cx="46" cy="43" r="1.15" fill="currentColor" stroke="none"/>
            <circle cx="44" cy="34" r="1.15" fill="currentColor" stroke="none"/>
            <path d="M25 45h14"/>
            <path d="M31 8v36M33 8v36"/>
        `,
        violin: `
            <path d="M34 8c2.4-3.2 7-2.4 7.4 1.1.4 2.6-2.2 4-4.2 3.4"/>
            <path d="M30 12h7v8h-7z"/>
            <path d="M28 14h2M37 14h2M28 17.5h2M37 17.5h2"/>
            <path d="M31.5 20h4v7h-4z"/>
            <path d="M32 27c-4.2.4-7 2.4-8.2 5.2-3.6.6-6.8 3.4-6.8 7.2 0 2.2 1.4 4 3.4 4.8-1.6 1.6-2.6 3.8-2.6 6.4 0 6.2 6.2 10.4 14.2 10.4s14.2-4.2 14.2-10.4c0-2.6-1-4.8-2.6-6.4 2-.8 3.4-2.6 3.4-4.8 0-3.8-3.2-6.6-6.8-7.2C39 29.4 36.2 27.4 32 27z"/>
            <path d="M26.5 40c.8 2.2.8 4.6 0 7.2M37.5 40c-.8 2.2-.8 4.6 0 7.2"/>
            <path d="M32 30v26"/>
            <path d="M29 56h6"/>
        `,
        viola: `
            <path d="M33 11c2.2-2.8 6.4-2 6.8 1 .3 2.2-2 3.4-3.8 2.8"/>
            <path d="M29.5 14.5h7v7h-7z"/>
            <path d="M27.5 16.5h2M36.5 16.5h2M27.5 19.2h2M36.5 19.2h2"/>
            <path d="M31.2 21.5h4.2v6h-4.2z"/>
            <path d="M32 28c-5 .4-8.4 2.6-9.6 5.6-4 .6-7.6 3.6-7.6 7.6 0 2.3 1.5 4.3 3.6 5.1-1.7 1.7-2.8 4-2.8 6.7 0 6.4 6.8 10.8 16.4 10.8s16.4-4.4 16.4-10.8c0-2.7-1.1-5-2.8-6.7 2.1-.8 3.6-2.8 3.6-5.1 0-4-3.6-7-7.6-7.6C40.4 30.6 37 28.4 32 28z"/>
            <path d="M25.8 41.5c.9 2.4.9 5 0 7.6M38.2 41.5c-.9 2.4-.9 5 0 7.6"/>
            <path d="M32 31v26"/>
            <path d="M28.5 57.5h7"/>
        `,
        cello: `
            <path d="M33.5 6.5c2-2.6 5.8-1.8 6.2.9.3 2-1.8 3.1-3.4 2.6"/>
            <path d="M30 10h6.5v6.5H30z"/>
            <path d="M28 12h2M36.5 12h2M28 14.8h2M36.5 14.8h2"/>
            <path d="M31.2 16.5h4v5.5h-4z"/>
            <path d="M32 22c-6 .6-10 3.2-11.4 6.6-4.6.8-8.6 4.2-8.6 8.8 0 2.6 1.7 4.8 4.2 5.8-2 2-3.2 4.6-3.2 7.6C13 58.2 21.2 63 32 63s19-4.8 19-11.6c0-3-1.2-5.6-3.2-7.6 2.5-1 4.2-3.2 4.2-5.8 0-4.6-4-8-8.6-8.8C42 25.2 38 22.6 32 22z"/>
            <path d="M25 38c1.1 3 1.1 6.2 0 9.4M39 38c-1.1 3-1.1 6.2 0 9.4"/>
            <path d="M32 24v34"/>
            <path d="M32 63v3" transform="translate(0 -2)"/>
            <path d="M28 58h8"/>
        `,
        contrabass: `
            <path d="M34 4c1.8-2.2 5-1.6 5.4.8.3 1.8-1.6 2.8-3 2.3"/>
            <path d="M30.5 7.5h6v5.5h-6z"/>
            <path d="M28.8 9h2M36.5 9h2M28.8 11.4h2M36.5 11.4h2"/>
            <path d="M31.4 13h4v5h-4z"/>
            <path d="M32 18c-8 .8-13 4.4-15 9-5 1.2-9 5.4-9 11.2 0 3.2 2 6 4.8 7.4-2.4 2.4-3.8 5.6-3.8 9.2C9 60.6 18.4 66 32 66s23-5.4 23-11.2c0-3.6-1.4-6.8-3.8-9.2 2.8-1.4 4.8-4.2 4.8-7.4 0-5.8-4-10-9-11.2-2-4.6-7-8.2-15-9z"/>
            <path d="M23.5 36c1.3 3.6 1.3 7.4 0 11.2M40.5 36c-1.3 3.6-1.3 7.4 0 11.2"/>
            <path d="M32 20v38"/>
            <path d="M32 62v4"/>
            <path d="M27 56h10"/>
        `
    };

    function tunnerIcon(name) {
        const inner = PATHS[name] || "";
        return `<svg class="ico" viewBox="0 0 64 64" fill="none" aria-hidden="true">${inner}</svg>`;
    }

    window.tunnerIcon = tunnerIcon;
    window.TUNNER_ICON_PATHS = PATHS;
})();
