# 📂 jsd12_week_07 - Dynamic Web & PokeAPI Integration

In this seventh week of the **JSD12** program, I've transitioned from static data to building an interactive **Pokemon Search Application**. This project demonstrates the seamless integration between a user interface and a live web service.

---

## 📑 Core Features

### 1. Interactive Pokemon Search 🔍
- **Dynamic Fetching**: Utilizing the `fetch()` API to retrieve real-time data from the **PokeAPI** based on user input.
- **Asynchronous Flow**: Handling JSON responses and managing the timing of data retrieval using `.then()` and `.catch()`.

### 2. DOM Manipulation Mastery 🏗️
- **Dynamic Element Creation**: Using `document.createElement()` to build UI components (cards, images, headings) on the fly.
- **State Management**: Implementing a **Reset** function to clear the container and reset the view without refreshing the page.
- **Event Handling**: Binding complex logic to button clicks to create a responsive user experience.

### 3. API Data Handling 📊
- Navigating complex JSON objects to extract specific properties like `sprites` (images), `abilities`, and `name`.

---

## 📁 Repository Structure

- `index.html`: The structural skeleton featuring input fields, action buttons, and a dedicated results container.
- `script.js`: The "brain" of the app containing the API logic and DOM manipulation functions.
- `style.css`: Custom styles to transform raw data into attractive Pokemon Cards.

---

## 💻 Code Highlight: Building the UI

```javascript
// Example of how I dynamically created the Pokemon Card this week
const pokemonDiv = document.createElement("div");
pokemonDiv.classList.add("pokemon-card");

const pokemonImage = document.createElement("img");
pokemonImage.src = data.sprites.front_default; // Accessing the sprite property

pokemonDiv.appendChild(pokemonImage);
pokemonContainer.appendChild(pokemonDiv);
