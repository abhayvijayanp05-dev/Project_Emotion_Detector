
"use strict";

/* =========================================
   EMOTIQ - APPLICATION LOGIC
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("analysisForm");

    const textInput = document.getElementById("textToAnalyze");

    const analyzeButton = document.getElementById("analyzeButton");

    const buttonText = document.getElementById("buttonText");

    const clearButton = document.getElementById("clearButton");

    const charCount = document.getElementById("charCount");

    const emptyState = document.getElementById("emptyState");

    const loadingState = document.getElementById("loadingState");

    const errorState = document.getElementById("errorState");

    const errorMessage = document.getElementById("errorMessage");

    const analysisResults = document.getElementById("analysisResults");


    const emotionNames = [
        "anger",
        "disgust",
        "fear",
        "joy",
        "sadness"
    ];


    const emotionSymbols = {
        anger: "!",
        disgust: "◉",
        fear: "△",
        joy: "✦",
        sadness: "◒"
    };


    /* =====================================
       CHARACTER COUNTER
    ===================================== */

    textInput.addEventListener("input", () => {

        const count = textInput.value.length;

        charCount.textContent = `${count} / 5000`;

    });


    /* =====================================
       CLEAR INPUT
    ===================================== */

    clearButton.addEventListener("click", () => {

        textInput.value = "";

        charCount.textContent = "0 / 5000";

        resetResults();

        textInput.focus();

    });


    /* =====================================
       FORM SUBMISSION
    ===================================== */

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const text = textInput.value.trim();

        if (!text) {

            textInput.focus();

            textInput.setCustomValidity(
                "Please enter some text to analyze."
            );

            textInput.reportValidity();

            return;

        }

        textInput.setCustomValidity("");

        await runEmotionAnalysis(text);

    });


    /* =====================================
       MAIN ANALYSIS FUNCTION
    ===================================== */

    async function runEmotionAnalysis(text) {

        setLoading(true);

        try {

            const params = new URLSearchParams({
                textToAnalyze: text
            });

            const response = await fetch(
                `/emotionDetector?${params.toString()}`,
                {
                    method: "GET",
                    headers: {
                        "Accept": "text/plain"
                    }
                }
            );

            const responseText = await response.text();

            if (!response.ok) {

                throw new Error(
                    `Server error (${response.status}). Please try again.`
                );

            }

            if (
                responseText.includes("Invalid text!") ||
                responseText.includes("error") ||
                responseText.includes("Error")
            ) {

                throw new Error(responseText);

            }

            const emotionData = parseEmotionResponse(responseText);

            displayResults(emotionData);

        } catch (error) {

            showError(
                error.message ||
                "Unable to connect to the emotion detection service."
            );

        } finally {

            setLoading(false);

        }

    }


    /* =====================================
       PARSE EXISTING FLASK RESPONSE
    ===================================== */

    function parseEmotionResponse(responseText) {

        const emotionData = {};

        emotionNames.forEach((emotion) => {

            const regex = new RegExp(
                `'${emotion}'\\s*:\\s*(-?\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?)`,
                "i"
            );

            const match = responseText.match(regex);

            if (!match) {

                throw new Error(
                    `Unable to read the ${emotion} score from the server response.`
                );

            }

            emotionData[emotion] = Number(match[1]);

            if (
                !Number.isFinite(emotionData[emotion]) ||
                emotionData[emotion] < 0 ||
                emotionData[emotion] > 1
            ) {

                throw new Error(
                    `The server returned an invalid ${emotion} score.`
                );

            }

        });


        const dominantMatch = responseText.match(
            /dominant emotion is\s+([a-z]+)/i
        );

        if (!dominantMatch) {

            throw new Error(
                "The dominant emotion could not be identified."
            );

        }

        emotionData.dominant_emotion =
            dominantMatch[1].toLowerCase();

        if (!emotionNames.includes(emotionData.dominant_emotion)) {

            throw new Error(
                "The server returned an unknown dominant emotion."
            );

        }

        return emotionData;

    }


    /* =====================================
       DISPLAY RESULTS
    ===================================== */

    function displayResults(data) {

        emptyState.hidden = true;

        errorState.hidden = true;

        analysisResults.hidden = false;


        const dominant = data.dominant_emotion;

        document.getElementById(
            "dominantEmotion"
        ).textContent = dominant;

        document.getElementById(
            "dominantSymbol"
        ).textContent = emotionSymbols[dominant];


        emotionNames.forEach((emotion) => {

            const row = document.querySelector(
                `[data-emotion="${emotion}"]`
            );

            const score = data[emotion];

            const percentage = score * 100;

            const roundedPercentage = percentage.toFixed(2);

            const valueElement = row.querySelector(
                ".emotion-value"
            );

            const progressElement = row.querySelector(
                ".progress-fill"
            );

            valueElement.textContent =
                `${roundedPercentage}%`;

            progressElement.style.width =
                `${percentage}%`;

            progressElement.setAttribute(
                "role",
                "progressbar"
            );

            progressElement.setAttribute(
                "aria-valuenow",
                roundedPercentage
            );

            progressElement.setAttribute(
                "aria-valuemin",
                "0"
            );

            progressElement.setAttribute(
                "aria-valuemax",
                "100"
            );

        });

    }


    /* =====================================
       LOADING STATE
    ===================================== */

    function setLoading(isLoading) {

        analyzeButton.disabled = isLoading;

        textInput.disabled = isLoading;

        clearButton.disabled = isLoading;

        buttonText.textContent = isLoading
            ? "Analyzing..."
            : "Analyze emotions";


        if (isLoading) {

            emptyState.hidden = true;

            analysisResults.hidden = true;

            errorState.hidden = true;

            loadingState.hidden = false;

        } else {

            loadingState.hidden = true;

        }

    }


    /* =====================================
       ERROR STATE
    ===================================== */

    function showError(message) {

        emptyState.hidden = true;

        analysisResults.hidden = true;

        loadingState.hidden = true;

        errorState.hidden = false;

        errorMessage.textContent = message;

    }


    /* =====================================
       RESET RESULTS
    ===================================== */

    function resetResults() {

        emptyState.hidden = false;

        analysisResults.hidden = true;

        errorState.hidden = true;

        loadingState.hidden = true;

        emotionNames.forEach((emotion) => {

            const row = document.querySelector(
                `[data-emotion="${emotion}"]`
            );

            row.querySelector(
                ".emotion-value"
            ).textContent = "0%";

            row.querySelector(
                ".progress-fill"
            ).style.width = "0%";

        });

    }

});
