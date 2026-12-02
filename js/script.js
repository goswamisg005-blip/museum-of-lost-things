
/* =========================================
   THE MUSEUM OF LOST THINGS
   Visitor Interaction
========================================= */


/* -----------------------------------------
   VISITOR CONTRIBUTION
----------------------------------------- */

const museumButton = document.getElementById("contributeButton");

if (museumButton) {

    museumButton.addEventListener("click", function () {

        const lostMemory = prompt(
            "Every lost thing has a story.\n\nWhat is something you wish you could keep forever?"
        );

        // Visitor cancelled the prompt
        if (lostMemory === null) {
            return;
        }

        const memory = lostMemory.trim();

        // Validate visitor input
        if (memory === "") {

            alert(
                "The museum has an empty space waiting for your story."
            );

            return;
        }

        // Confirm contribution
        alert(
            "A new memory has found its place.\n\n" +
            "Your story: \"" + memory + "\"\n\n" +
            "Thank you for being part of the Museum of Lost Things."
        );

    });

}


/* -----------------------------------------
   ARTIFACT STORY POPUP
----------------------------------------- */

const storyPopup = document.getElementById("storyPopup");
const popupTitle = document.getElementById("popupTitle");
const popupStory = document.getElementById("popupStory");
const closePopup = document.getElementById("closePopup");

const artifactCards = document.querySelectorAll(".artifact-card");


/* Stories associated with each artifact */

const artifactStories = {

    "The Last Photograph":
        "A moment frozen in time. Some memories never fade, even when the people in them are gone.",

    "An Unsent Letter":
        "Some words are written with love, but never find the courage to reach their destination.",

    "The Forgotten Key":
        "A key without a door. Perhaps it once belonged to a place someone called home."

};


/* Open artifact story */

function openStory(artifactName, story) {

    if (!storyPopup || !popupTitle || !popupStory) {
        return;
    }

    popupTitle.textContent = artifactName;
    popupStory.textContent = story;

    storyPopup.style.display = "flex";

    document.body.style.overflow = "hidden";
}


/* Close artifact story */

function closeStory() {

    if (!storyPopup) {
        return;
    }

    storyPopup.style.display = "none";

    document.body.style.overflow = "";

}


/* Attach click events to artifact cards */

artifactCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const heading = card.querySelector("h3");

        if (!heading) {
            return;
        }

        const artifactName = heading.textContent.trim();
        const story = artifactStories[artifactName];

        if (story) {
            openStory(artifactName, story);
        }

    });

});


/* Close popup using the close button */

if (closePopup) {

    closePopup.addEventListener("click", closeStory);

}


/* Close popup when clicking outside its content */

if (storyPopup) {

    storyPopup.addEventListener("click", function (event) {

        if (event.target === storyPopup) {
            closeStory();
        }

    });

}


/* Close popup using the Escape key */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && storyPopup) {

        closeStory();

    }

});
