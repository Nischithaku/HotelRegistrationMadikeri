
/* =========================================
   STAYEASE VOICE ASSISTANT
   Speech Recognition + Spoken Responses
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const voicePanel = document.getElementById("voicePanel");
    const voiceLauncher = document.getElementById("voiceLauncher");
    const closeVoiceAgent = document.getElementById("closeVoiceAgent");
    const voiceMicButton = document.getElementById("voiceMicButton");

    const voiceResponse = document.getElementById("voiceResponse");
    const voiceTranscript = document.getElementById("voiceTranscript");
    const voiceMicStatus = document.getElementById("voiceMicStatus");

    if (
        !voicePanel || !voiceLauncher || !closeVoiceAgent ||
        !voiceMicButton || !voiceResponse ||
        !voiceTranscript || !voiceMicStatus
    ) {
        return;
    }


    // =====================================
    // 1. OPEN AND CLOSE ASSISTANT
    // =====================================

    voiceLauncher.addEventListener("click", function () {
        voicePanel.classList.add("active");
        voiceLauncher.style.display = "none";
    });

    closeVoiceAgent.addEventListener("click", function () {
        voicePanel.classList.remove("active");
        voiceLauncher.style.display = "block";

        if (recognition) {
            recognition.stop();
        }
    });


    // =====================================
    // 2. TEXT-TO-SPEECH
    // =====================================

    function speak(message) {

        if (!("speechSynthesis" in window)) {
            voiceResponse.textContent = message;
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(message);

        speech.lang = "en-IN";
        speech.rate = 0.95;
        speech.pitch = 1;
        speech.volume = 1;

        voiceResponse.textContent = message;

        window.speechSynthesis.speak(speech);
    }


    // =====================================
    // 3. SPEECH RECOGNITION SETUP
    // =====================================

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    let recognition = null;
    let isListening = false;

    if (SpeechRecognition) {

        recognition = new SpeechRecognition();

        recognition.lang = "en-IN";
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = function () {

            isListening = true;

            voiceMicButton.classList.add("listening");
            voiceMicStatus.textContent = "Listening... Speak now";

            voiceTranscript.textContent = "I'm listening...";
        };


        recognition.onresult = function (event) {

            const transcript =
                event.results[0][0].transcript.toLowerCase().trim();

            voiceTranscript.textContent = "You said: " + transcript;

            handleVoiceCommand(transcript);
        };


        recognition.onerror = function (event) {

            let message = "Something went wrong. Please try again.";

            if (event.error === "not-allowed") {
                message = "Microphone permission denied. Please allow microphone access.";
            } else if (event.error === "no-speech") {
                message = "I couldn't hear you. Please speak again.";
            } else if (event.error === "network") {
                message = "Speech recognition needs an internet connection.";
            }

            voiceResponse.textContent = message;
            voiceMicStatus.textContent = "Tap to try again";
        };


        recognition.onend = function () {

            isListening = false;

            voiceMicButton.classList.remove("listening");
            voiceMicStatus.textContent = "Tap to speak";
        };

    } else {

        voiceMicButton.disabled = true;
        voiceMicStatus.textContent =
            "Voice recognition is not supported in this browser.";

        voiceResponse.textContent =
            "Please open StayEase in a supported browser such as Google Chrome.";
    }


    // =====================================
    // 4. MICROPHONE BUTTON
    // =====================================

    voiceMicButton.addEventListener("click", function () {

        if (!recognition) {
            return;
        }

        if (isListening) {
            recognition.stop();
            return;
        }

        window.speechSynthesis.cancel();

        try {
            recognition.start();
        } catch (error) {
            voiceMicStatus.textContent =
                "Please wait a moment and try again.";
        }

    });


    // =====================================
    // 5. WEBSITE NAVIGATION
    // =====================================

    function navigateTo(page, message) {

        speak(message);

        setTimeout(function () {
            window.location.href = page;
        }, 1300);

    }


    // =====================================
    // 6. VOICE COMMAND HANDLER
    // =====================================

    function handleVoiceCommand(command) {

        // HOME
        if (
            command.includes("home") ||
            command.includes("main page")
        ) {
            navigateTo(
                "index.html",
                "Taking you to the StayEase home page."
            );
            return;
        }


        // HOTELS
        if (
            command.includes("hotel") ||
            command.includes("show stays") ||
            command.includes("show properties")
        ) {
            navigateTo(
                "hotels.html",
                "Here are the hotels available on StayEase."
            );
            return;
        }


        // ABOUT
        if (command.includes("about")) {
            navigateTo(
                "about.html",
                "Taking you to the About StayEase page."
            );
            return;
        }


        // CONTACT
        if (
            command.includes("contact") ||
            command.includes("support") ||
            command.includes("help me contact")
        ) {
            navigateTo(
                "contact.html",
                "Taking you to our contact page."
            );
            return;
        }


        // MY BOOKINGS
        if (
            command.includes("my booking") ||
            command.includes("my reservation") ||
            command.includes("booking history")
        ) {
            navigateTo(
                "my-bookings.html",
                "Opening your booking history."
            );
            return;
        }


        // ROOM INFORMATION
        if (
            command.includes("room price") ||
            command.includes("room cost") ||
            command.includes("how much")
        ) {
            speak(
                "Our sample room prices are: Deluxe Room, 5,000 rupees per night; Premium Room, 7,500 rupees per night; and Luxury Suite, 10,000 rupees per night. Actual prices may vary by hotel."
            );
            return;
        }


        // ROOM TYPES
        if (
            command.includes("room type") ||
            command.includes("what rooms") ||
            command.includes("available rooms")
        ) {
            speak(
                "StayEase offers three sample room categories: Deluxe Room, Premium Room and Luxury Suite. Visit the room details page to explore them."
            );
            return;
        }


        // DESTINATION
        if (
            command.includes("coorg") ||
            command.includes("madikeri") ||
            command.includes("destination")
        ) {
            speak(
                "StayEase helps you explore beautiful stays and experiences in Coorg, including the Madikeri region. You can browse our hotels to explore available properties."
            );
            return;
        }


        // GREETING
        if (
            command.includes("hello") ||
            command.includes("hi") ||
            command.includes("hey")
        ) {
            speak(
                "Hello! Welcome to StayEase. How can I help you plan your stay in Coorg?"
            );
            return;
        }


        // THANK YOU
        if (command.includes("thank")) {
            speak(
                "You're welcome! Thank you for choosing StayEase."
            );
            return;
        }


        // HELP
        if (
            command.includes("help") ||
            command.includes("what can you do")
        ) {
            speak(
                "I can help you navigate StayEase, explore hotels, learn about room types and prices, and open your booking history. Try saying, show me hotels."
            );
            return;
        }


        // UNKNOWN COMMAND
        speak(
            "Sorry, I didn't understand that request. You can ask me to show hotels, tell you about room prices, or open your bookings."
        );

    }

});
