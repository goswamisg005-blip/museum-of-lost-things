
/* =========================================
   THE MUSEUM OF LOST THINGS
   Visitor Interaction
========================================= */


// Select the visitor contribution button
const museumButton = document.getElementById("contributeButton");


// Listen for a visitor clicking the button
museumButton.addEventListener("click", function () {

    // Ask the visitor to share a memory
    const lostMemory = prompt(
        "Every lost thing has a story.\n\nWhat is something you wish you could keep forever?"
    );


    // Check if the visitor cancelled
    if (lostMemory === null) {
        return;
    }


    // Remove unnecessary spaces
    const memory = lostMemory.trim();


    // Check if the visitor left the response empty
    if (memory === "") {

        alert(
            "The museum has an empty space waiting for your story."
        );

        return;
    }


    // Welcome the visitor's contribution
    alert(
        "A new memory has found its place.\n\n" +
        "Your story: \"" + memory + "\"\n\n" +
        "Thank you for being part of the Museum of Lost Things."
    );

});
// Select the popup elements
const storyPopup = document.getElementById("storyPopup");
const popupTitle = document.getElementById("popupTitle");
const popupStory = document.getElementById("popupStory");
const closePopup = document.getElementById("closePopup");

// Select all artifact cards
const artifactCards = document.querySelectorAll(".artifact-card");

// Add stories to the artifact cards
artifactCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const artifactName = card.querySelector("h3").textContent;

        let story = "";

        if (artifactName === "The Last Photograph") {
            story = "A moment frozen in time. Some memories never fade, even when the people in them are gone.";
        }

        else if (artifactName === "An Unsent Letter") {
            story = "Some words are written with love, but never find the courage to reach their destination.";
        }

        else if (artifactName === "The Forgotten Key") {
            story = "A key without a door. Perhaps it once belonged to a place someone called home.";
        }

        popupTitle.textContent = artifactName;
        popupStory.textContent = story;

        storyPopup.style.display = "flex";

    });

});

// Close the popup using the X button
closePopup.addEventListener("click", function () {
    storyPopup.style.display = "none";
});
// Close popup when clicking outside the content
storyPopup.addEventListener("click", function (event) {

    if (event.target === storyPopup) {
        storyPopup.style.display = "none";
    }

});