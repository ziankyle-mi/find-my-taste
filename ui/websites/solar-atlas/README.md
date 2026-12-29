# Solar Atlas

An interactive field guide to the eight planets. Extract the ZIP, then open index.html. The atlas works offline. Only the source links require a connection.

Choose a planet from the strip or orbital map. Drag to rotate and tilt, scroll over the globe to zoom, or select Reset view. The left and right arrows cycle worlds. W A S D rotates, + and - zoom, R resets, F toggles fullscreen where available. Open Explore planet for the field notes and the wordmark for help and sources.

## Files

- solar-atlas.js contains the planet data and interactions.
- globe.js projects each map onto a 3D spheroid and calculates the ring intersections and lighting.
- textures.js embeds the maps so the 3D renderer can read pixels when opened from disk.
- style.css and index.html control the layout.

## Credits

The surface, cloud, ring, Sun and Milky Way maps are by Solar System Scope, https://www.solarsystemscope.com/textures/ under CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. They were resized, cropped, color adjusted, composited and shaded for this project. Keep the attribution with adaptations.

Measurements are rounded from NASA’s Planetary Fact Sheet, https://nssdc.gsfc.nasa.gov/planetary/factsheet/. Field notes draw on NASA Science, https://science.nasa.gov/solar-system/planets/. Sizes, orbits, lighting and relative positions are illustrative. The fonts and licenses are included in fonts/.
