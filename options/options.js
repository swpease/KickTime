/**
 * Saves the preferred format for what is displayed on the Kick webpage.
 */
function saveDisplayFormat(e) {
  browser.storage.sync.set({
    displayFormat: document.querySelector("#kt-display").value
  });

  e.preventDefault();
}

/**
 * Sets the <select> to the current saved format.
 */
function restoreDisplayFormat() {
  let gettingFormat = browser.storage.sync.get({ displayFormat: "watched-dh" });

  gettingFormat.then((res) => {
    document.querySelector("#kt-display").value = res.displayFormat;
  }, (error) => {
    console.log(`Error: ${error}`);
  });
}

document.addEventListener('DOMContentLoaded', restoreDisplayFormat);
document.querySelector("form").addEventListener("submit", saveDisplayFormat);
