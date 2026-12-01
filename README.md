# The Wisdom Centre prayer times display

The TV display for The Wisdom Cultural Islamic Centre, Birmingham.

Live page: https://majidadnane.github.io/wisdom-display/

- `data.js` holds everything that changes: the monthly timetable, the scrolling messages and the notices. It is the only file that needs editing.
- `index.html` is the display itself.
- `assets/` holds the logo, textures and posters.

The masjid's player runs its own copy of the display and pulls `data.js` from here when it starts and at 3am each night, so it keeps working if the internet drops.
