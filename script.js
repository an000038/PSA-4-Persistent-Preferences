const colorList = document.getElementById("color-list");
const themeSelect = document.getElementById("theme-select");
const listStyleSelect = document.getElementById("list-style-select");

const colors = ["Red", "Blue", "Green", "Orange", "Purple"];

const defaultPreferences = {
  theme: "light",
  listStyle: "expanded"
};

function createListItems() {
  colorList.innerHTML = "";

  colors.forEach((color) => {
    const listItem = document.createElement("li");
    listItem.textContent = color;
    colorList.appendChild(listItem);
  });
}

function savePreferences(preferences) {
  localStorage.setItem("preferences", JSON.stringify(preferences));
}

function getPreferences() {
  const storedPreferences = localStorage.getItem("preferences");

  if (storedPreferences) {
    return JSON.parse(storedPreferences);
  }

  return defaultPreferences;
}

function applyPreferences(preferences) {
  document.body.dataset.theme = preferences.theme;
  document.body.dataset.listStyle = preferences.listStyle;

  themeSelect.value = preferences.theme;
  listStyleSelect.value = preferences.listStyle;
}

function handleThemeChange(event) {
  const currentPreferences = getPreferences();
  const updatedPreferences = {
    ...currentPreferences,
    theme: event.target.value
  };

  applyPreferences(updatedPreferences);
  savePreferences(updatedPreferences);
}

function handleListStyleChange(event) {
  const currentPreferences = getPreferences();
  const updatedPreferences = {
    ...currentPreferences,
    listStyle: event.target.value
  };

  applyPreferences(updatedPreferences);
  savePreferences(updatedPreferences);
}

function init() {
  createListItems();

  const savedPreferences = getPreferences();
  applyPreferences(savedPreferences);

  themeSelect.addEventListener("change", handleThemeChange);
  listStyleSelect.addEventListener("change", handleListStyleChange);
}

document.addEventListener("DOMContentLoaded", init);