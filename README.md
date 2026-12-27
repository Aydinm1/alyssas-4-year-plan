# Alyssa's 4 Year Plan

A four-year course planner for UCLA Public Health students exploring BA, BS, and pre-med coursework.

- Drag courses across quarters and add summer terms individually.
- Track degree requirements, incoming credits, and waivers.
- Explore prerequisite paths and see which courses a class unlocks.

## Run locally

Open `index.html` in a browser or serve the repository with `python3 -m http.server 8000` and visit http://localhost:8000. No build step or dependencies are required.

## Storage and backups

ChatGPT Sites stores committed changes per signed-in account in D1. Open the original browser first to import existing plans. Local files and static deployments use browser storage only. Run `node build.mjs` for the hosted Worker with D1 binding `DB` and the migration in `drizzle`. Only deploy behind the Sites gateway that authenticates and supplies the user ID. Use **Manage plans → Download a backup** before clearing browser data. Backups contain personal schedule data and should stay private.

## Course data

The initial catalog and requirement rules are defined in `index.html`. They are planning estimates and include placeholders. Check the [UCLA catalog](https://catalog.registrar.ucla.edu/), your degree audit, and individual medical school requirements before enrolling.
