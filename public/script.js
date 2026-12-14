
// GET HTML ELEMENTS

const emailForm = document.getElementById("emailForm");

const emailType = document.getElementById("emailType");

const recipient = document.getElementById("recipient");

const description = document.getElementById("description");

const tone = document.getElementById("tone");

const length = document.getElementById("length");

const generateBtn = document.getElementById("generateBtn");

const buttonText = document.getElementById("buttonText");

const resultCard = document.getElementById("resultCard");

const emailSubject = document.getElementById("emailSubject");

const emailContent = document.getElementById("emailContent");

const copyBtn = document.getElementById("copyBtn");

const regenerateBtn = document.getElementById("regenerateBtn");

const clearBtn = document.getElementById("clearBtn");

const errorMessage = document.getElementById("errorMessage");


// STORE THE LAST REQUEST

let lastRequest = null;


// GENERATE EMAIL FUNCTION

async function generateEmail() {

    const requestData = {
        emailType: emailType.value,
        recipient: recipient.value.trim(),
        description: description.value.trim(),
        tone: tone.value,
        length: length.value
    };

    if (!requestData.description) {

        errorMessage.textContent =
            "Please describe the email you want to generate.";

        return;
    }


    // SHOW LOADING STATE

    generateBtn.disabled = true;

    buttonText.textContent = "Generating your email...";

    errorMessage.textContent = "";

    resultCard.classList.add("hidden");


    try {

        // SEND REQUEST TO OUR BACKEND

        const response = await fetch("/api/generate-email", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(requestData)

        });


        const data = await response.json();


        // CHECK FOR ERRORS

        if (!response.ok) {

            throw new Error(
                data.error || "Something went wrong."
            );

        }


        // SAVE REQUEST FOR REGENERATION

        lastRequest = requestData;


        // DISPLAY GENERATED EMAIL

        emailSubject.textContent = data.subject;

        emailContent.textContent = data.body;

        resultCard.classList.remove("hidden");


        // MOVE TO RESULT SECTION

        resultCard.scrollIntoView({
            behavior: "smooth"
        });


    } catch (error) {

        errorMessage.textContent = error.message;

    } finally {

        // RESTORE BUTTON

        generateBtn.disabled = false;

        buttonText.textContent = "✨ Generate My Email";

    }

}


// WHEN USER SUBMITS THE FORM

emailForm.addEventListener("submit", function(event) {

    event.preventDefault();

    generateEmail();

});


// COPY GENERATED EMAIL

copyBtn.addEventListener("click", async function() {

    const completeEmail =
        "Subject: " + emailSubject.textContent +
        "\n\n" + emailContent.textContent;

    try {

        await navigator.clipboard.writeText(completeEmail);

        copyBtn.textContent = "Copied!";

        setTimeout(() => {

            copyBtn.textContent = "Copy Email";

        }, 2000);

    } catch (error) {

        errorMessage.textContent =
            "Could not copy the email. Please select and copy it manually.";

    }

});


// REGENERATE EMAIL

regenerateBtn.addEventListener("click", function() {

    if (lastRequest) {

        generateEmail();

    }

});


// CLEAR EVERYTHING

clearBtn.addEventListener("click", function() {

    emailForm.reset();

    resultCard.classList.add("hidden");

    errorMessage.textContent = "";

    emailSubject.textContent = "";

    emailContent.textContent = "";

    lastRequest = null;

});

