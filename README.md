# My Evil Superhero Hit-List - But Super Smart !!!

## Project Overview

Welcome, fellow mastermind! You have successfully infiltrated the database containing confidential data on the world's so-called "superheroes." This interactive, villainous interface has been built to organize, analyze, and expose these heroes. 

This project displays superhero data fetched dynamically from an external source in a highly interactive, sortable, searchable, and paginated table. It is built entirely from scratch using **Vanilla JavaScript, HTML, and CSS** without relying on any external frameworks.

## Learning Objectives

Through the completion of this hit-list, the following skills were honed:
- **Asynchronous JavaScript:** Fetching and handling JSON data using the `fetch` API and Promises.
- **DOM Manipulation:** Dynamically creating and updating DOM elements to display structured data.
- **Client-Side Interactivity:** Implementing robust pagination, live search, and sorting mechanisms in the browser.
- **Data Structures:** Working with nested data and handling multiple data types properly.
- **Vanilla Web Development:** Building a responsive and efficient web interface using pure JavaScript, HTML, and CSS.

## Features

### Data Fetching
- Asynchronously retrieves superhero profiles from the `all.json` API endpoint.
- Displays key attributes: Icon, Name, Full Name, Powerstats, Race, Gender, Height, Weight, Place of Birth, and Alignment.

### Live Search
- Instantly filters superheroes by name as you type.
- No need for a submit button—the UI updates on the fly!

### Dynamic Sorting
- Click any table column header to sort alphabetically or numerically depending on the data type.
- Default sorting is alphabetical by the "Name" column.
- First click sorts ascending, subsequent clicks toggle between ascending and descending.
- Properly sorts string values containing numbers (e.g., `"78 kg"` comes before `"100 kg"`).
- Missing data (`null` or `undefined`) is consistently sorted last, regardless of the sort direction.

### Pagination
- View the massive database in manageable chunks.
- Dropdown select to adjust page sizes: `10`, `20` (default), `50`, `100`, or `All` results.

## Bonus Features (Villain Upgrades)

- **Field-Specific Search:** Select which specific data field the search term applies to.
- **Custom Search Operators:** Advanced querying including `include`, `exclude`, `fuzzy`, and numerical operators (`=`, `!=`, `<`, `>`).
- **Detailed Profile View:** Click on a hero to reveal a full dossier with all available intel and an enlarged mugshot.
- **Slick UI/UX:** Custom, villain-themed CSS styling making the interface both fun and fearsome.
- **State Persistence:** URL updates dynamically based on search terms, filters, and open detail views—perfect for bookmarking your next target.

## Setup & Installation

1. Clone this repository to your local machine:
   ```bash
<<<<<<< HEAD
   git clone <your-repo-url>
=======
   git clone https://learn.zone01kisumu.ke/git/odvalery/sortable.git
>>>>>>> 221834c (DOCS/README.MD: Add the main documentation of the project)
   ```
2. Navigate into the project directory:
   ```bash
   cd sortable
   ```
3. Open `index.html` in your favorite modern web browser, or start a local development server:
   ```bash
   npx serve .
   ```

## Technologies Used
- **HTML5:** Semantic structure.
- **CSS3:** Custom styling and responsive design.
- **Vanilla JavaScript (ES6+):** Application logic, DOM manipulation, and data fetching.

---
*Now, let us begin our analysis and exploit their weaknesses...*