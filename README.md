# ODD. × Marriott Vacation Club Bangkok

Static GitHub Pages site. The new homepage uses index.html, hub.css, hub.js and data.js. The previous site remains in archive.html with its original content.json, style.css and app.js.

## Build

Run npm ci, then node build.cjs. Check in office.bundle.js after changing the office. Pages needs no server or database. For an offline review, run node build.cjs <absolute-private-roster-path> <absolute-output-path-outside-repo> with both paths outside this repository. Never publish the resulting HTML. It contains the private roster in plain text. Keep private data off GitHub, including feature branches. Review photo permissions before publishing.

## Content

Edit data.js. Each feed takes an array of entries. Empty announcements and events display a short empty state. Use title, category, date, time, location, description, details, image, validity and link as needed. Use Bangkok dates and local asset paths. External links must use HTTPS. Calendar entries do not register anyone. Community kudos, introductions and recommendations use the same entry fields. Comments remain reserved for later.

Keep profiles empty in the public build. It shows anonymous animated figures only. The private JSON is an ordered array with name, department, look, gender, scale and special from the existing approved design. Optional profile fields are avatar, role, introduction, interests, message, favourites and languages. No shifts, contact details, attendance or availability. Reactions are local animations only. Accounts, editing, RSVP and synchronized messages would require a separate approved project.

## Floor plan

Map coordinates and shared destinations live in map.js. Use a department label in areas and add it to departments in data.js. Add furniture using the existing types. New props belong in interior.js with a solid footprint if appropriate. Keep paths open around furniture. The navigation grid in movement.js reserves both ends of each move. Sofa seats use approach nodes. Actors.js supplies the block models, controls.js handles touch, mouse, search and fullscreen. Test keyboard, reduced motion, mobile and privacy again before publishing.
