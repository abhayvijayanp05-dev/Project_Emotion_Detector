# EMOTIQ — AI-Powered Emotion Detection Web Application

[![Python](https://img.shields.io/badge/Python-3.x-blue?logo=python)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Framework-Flask-black?logo=flask)](https://flask.palletsprojects.com/)
[![IBM Watson](https://img.shields.io/badge/AI-IBM%20Watson-052FAD?logo=ibm)](https://www.ibm.com/products/watson-natural-language-processing)
[![License](https://img.shields.io/badge/License-Apache%202.0-green.svg)](LICENSE)

**EMOTIQ** is an AI-powered web application that analyzes written text and identifies its underlying emotional signals using IBM Watson's Natural Language Processing service.

The application integrates a Python-based Flask backend with an interactive web interface, allowing users to submit text and receive emotion scores for five emotional categories: anger, disgust, fear, joy, and sadness.

---

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Installation and Setup](#installation-and-setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Emotion Detection Module](#emotion-detection-module)
- [Testing](#testing)
- [Error Handling and Limitations](#error-handling-and-limitations)
- [Screenshots](#screenshots)
- [Security Considerations](#security-considerations)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## Overview

Understanding the emotional context of written communication is an important capability in modern Natural Language Processing applications.

EMOTIQ demonstrates how an external AI-powered NLP service can be integrated into a Python web application to analyze textual input and present machine-generated emotional predictions through a user-friendly interface.

The application uses:

- Flask to handle HTTP requests and serve the web interface.
- IBM Watson NLP to perform emotion prediction.
- Python Requests to communicate with the external NLP service.
- JavaScript to manage user interactions and display results.
- HTML and CSS to provide the application interface.

**Project Type:** AI-powered Web Application  
**Project Status:** Functional implementation; further engineering improvements recommended.

## Problem Statement

Traditional sentiment analysis generally focuses on broad classifications such as positive, negative, or neutral.

However, written communication can express several distinct emotions that provide more detailed contextual information.

This project addresses that problem by integrating an NLP-based emotion prediction service capable of identifying five emotional categories from submitted text.

## Key Features

### 1. Multi-Emotion Detection

Analyzes written text and retrieves scores for:

| Emotion | Description |
|---|---|
| Anger | Indicates anger-related emotional signals |
| Disgust | Indicates disgust-related emotional signals |
| Fear | Indicates fear-related emotional signals |
| Joy | Indicates joy-related emotional signals |
| Sadness | Indicates sadness-related emotional signals |

### 2. Dominant Emotion Identification

Identifies the emotion with the highest returned score.

### 3. Interactive Web Interface

Provides a browser-based interface for submitting text and viewing analysis results.

### 4. Dynamic Results Visualization

Displays emotion scores through percentage-based progress indicators.

### 5. Application States

The frontend provides:
- Initial empty state.
- Analysis loading state.
- Error state.
- Completed analysis state.

### 6. Automated Testing

Includes Python unittest-based tests covering five emotion-detection scenarios.

---

## Technology Stack

| Category | Technology |
|---|---|
| Programming Language | Python |
| Backend Framework | Flask |
| AI / NLP | IBM Watson NLP EmotionPredict service |
| HTTP Communication | Requests |
| Frontend | HTML5 |
| Styling | CSS3 |
| Client-side Programming | JavaScript |
| Testing | Python unittest |
| Version Control | Git and GitHub |

---

## System Architecture

The application follows a straightforward client-server architecture.

```mermaid
flowchart TD
    A[User] --> B[Web Interface]
    B --> C[JavaScript]
    C --> D[Flask Server]
    D --> E[EmotionDetection Package]
    E --> F[IBM Watson NLP Service]
    F --> E
    E --> D
    D --> C
    C --> G[Display Emotion Results]
```

### Architecture Components

**Frontend Layer**

HTML, CSS, and JavaScript provide the user interface and handle asynchronous analysis requests.

**Backend Layer**

The Flask application receives HTTP requests, invokes the emotion detection module, and formats the response.

**AI Processing Layer**

The EmotionDetection package communicates with IBM Watson's NLP EmotionPredict endpoint and extracts the five emotion scores.

---

## Project Structure

```text
Project_Emotion_Detector/
│
├── EmotionDetection/
│   ├── __init__.py
│   └── emotion_detection.py
│
├── static/
│   ├── mywebscript.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── server.py
├── test_emotion_detection.py
├── .gitignore
├── LICENSE
└── README.md
```

### Important Files

| File | Responsibility |
|---|---|
| `server.py` | Flask application and HTTP routes |
| `EmotionDetection/__init__.py` | Python package initialization |
| `EmotionDetection/emotion_detection.py` | IBM Watson NLP integration and emotion extraction |
| `templates/index.html` | Web application interface |
| `static/style.css` | Interface styling and responsive layouts |
| `static/mywebscript.js` | Client-side interactions and result rendering |
| `test_emotion_detection.py` | Automated emotion-detection tests |

---

## How It Works

The application follows this processing workflow:

1. The user enters a text statement in the web interface.
2. JavaScript captures the submitted text.
3. The frontend sends a GET request to the Flask `/emotionDetector` endpoint.
4. Flask invokes the `emotion_detector()` function.
5. The Python module submits the text to IBM Watson NLP.
6. Watson returns emotion predictions.
7. The Python module extracts the five emotion scores.
8. The dominant emotion is identified using Python's `max()` function.
9. Flask formats the response.
10. JavaScript processes the response and updates the interface.

---

## Installation and Setup

### Prerequisites

Install the following:

- Python 3
- pip
- Git
- A modern web browser
- Internet connectivity for the external IBM Watson NLP service

### Step 1: Clone the Repository

```bash
git clone https://github.com/abhayvijayanp05-dev/Project_Emotion_Detector.git
```

Navigate into the project directory:

```bash
cd Project_Emotion_Detector
```

### Step 2: Create a Virtual Environment

**Windows:**

```bash
python -m venv venv
venv\Scripts\activate
```

**Linux / macOS:**

```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

The repository currently does not include a dependency manifest.

Install the verified direct Python dependencies:

```bash
python -m pip install Flask requests
```

### Step 4: Verify the Installation

```bash
python -c "import flask, requests; print('Dependencies installed successfully')"
```

---

## Running the Application

Start the Flask development server:

```bash
python server.py
```

The application is configured to run on port `5000`.

Open the following address in your browser:

```text
http://localhost:5000
```

**Note:** The current server configuration binds to `0.0.0.0`. This makes the development server listen on all network interfaces. Do not expose the development server directly to an untrusted network.

---

## API Documentation

The application exposes two Flask routes.

### 1. Home Endpoint

| Property | Value |
|---|---|
| Endpoint | `/` |
| Method | GET |
| Purpose | Renders the main application interface |
| Response | HTML |

Example:

```http
GET /
```

### 2. Emotion Detection Endpoint

| Property | Value |
|---|---|
| Endpoint | `/emotionDetector` |
| Method | GET |
| Query Parameter | `textToAnalyze` |
| Response | Formatted text |

Example request:

```http
GET /emotionDetector?textToAnalyze=I%20am%20happy
```

Example using cURL:

```bash
curl --get \
  --data-urlencode "textToAnalyze=I am happy" \
  http://localhost:5000/emotionDetector
```

The endpoint invokes the emotion detection function and returns the emotion scores and dominant emotion as formatted text.

**Example response format:**

```text
For the given statement, the system response is
'anger': 0.01, 'disgust': 0.02, 'fear': 0.03,
'joy': 0.90 and 'sadness': 0.04.
The dominant emotion is joy.
```

The values above illustrate the response format; they are not fixed predictions.

---

## Emotion Detection Module

The core processing function is:

```python
from EmotionDetection.emotion_detection import emotion_detector

result = emotion_detector("I love this new technology.")

print(result)
```

The function returns a dictionary containing:

```python
{
    "anger": 0.0,
    "disgust": 0.0,
    "fear": 0.0,
    "joy": 0.0,
    "sadness": 0.0,
    "dominant_emotion": "joy"
}
```

The numeric values above are illustrative.

### External NLP Service

The application communicates with the following IBM Watson NLP endpoint:

```text
https://sn-watson-emotion.labs.skills.network/v1/watson.runtime.nlp.v1/NlpService/EmotionPredict
```

The request includes the model identifier:

```text
emotion_aggregated-workflow_lang_en_stock
```

The integration uses Python's Requests library to submit the input text and retrieve emotion predictions.

The external service must be accessible for analysis requests to succeed.

---

## Testing

The project includes automated tests implemented using Python's built-in `unittest` framework.

Run the test suite:

```bash
python -m unittest -v test_emotion_detection
```

The existing tests cover five scenarios:

| Test Input | Expected Dominant Emotion |
|---|---|
| I am glad this happened | Joy |
| I am really mad about this | Anger |
| I feel disgusted just hearing about this | Disgust |
| I am so sad about this | Sadness |
| I am really afraid that this will happen | Fear |

**Testing limitation:** The current tests invoke the external IBM Watson service directly. They therefore depend on network connectivity and external service availability.

---

## Error Handling and Limitations

The current implementation includes basic error handling:

- HTTP 400 responses from Watson return a dictionary with `None` values.
- The Flask endpoint checks whether the dominant emotion is `None`.
- The frontend displays loading and error states.
- Invalid or unparseable frontend responses are rejected by the JavaScript parser.

### Known Limitations

- Network exceptions and unexpected external API responses are not comprehensively handled.
- The Watson request does not currently specify a timeout.
- The analysis endpoint uses GET rather than POST.
- The backend does not enforce the displayed 5,000-character limit.
- The response uses formatted text rather than a structured JSON contract.
- No authentication or user management is implemented.
- No persistent storage or analysis history is implemented.

---

## Screenshots

Screenshots should be added after capturing the actual running application.

Suggested structure:

```text
screenshots/
├── dashboard.png
├── text-input.png
├── emotion-results.png
└── error-state.png
```

### Application Dashboard

<!-- Add screenshots/dashboard.png -->

### Emotion Analysis Results

<!-- Add screenshots/emotion-results.png -->

### Error Handling Interface

<!-- Add screenshots/error-state.png -->

---

## Security Considerations

The application is an educational implementation and should not be considered production-hardened.

Before production deployment, consider the following:

- Use POST requests for submitting potentially sensitive text.
- Validate and limit input on the backend.
- Configure request timeouts.
- Handle external service failures safely.
- Avoid exposing internal exception details to users.
- Use a production-grade WSGI server.
- Apply HTTPS in deployed environments.
- Review logging policies to prevent accidental exposure of submitted text.
- Keep credentials and private configuration outside source control if future integrations require them.

The current implementation does not include user authentication, authorization, or a database.

---

## Future Improvements

The following are proposed enhancements and are not currently implemented.

### Backend Improvements

- Introduce structured JSON API responses.
- Add comprehensive exception handling.
- Implement request timeouts and input validation.
- Add configurable service endpoints.
- Add dependency version management.

### Testing Improvements

- Add mocked Watson API responses.
- Introduce Flask route tests.
- Expand invalid-input and failure-scenario coverage.
- Add test coverage reporting.

### Frontend Improvements

- Improve accessibility.
- Enforce input length restrictions.
- Add clearer API error messages.
- Improve frontend/backend response handling.

### Production Readiness

- Introduce a production WSGI server.
- Add application logging.
- Configure environment-specific settings.
- Implement automated testing through GitHub Actions.
- Add deployment documentation.

---

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run the existing test suite.
5. Submit a pull request describing your changes.

Please avoid committing passwords, API credentials, tokens, virtual environments, or other sensitive files.

---

## License

This project includes an Apache License 2.0 license file.

See [LICENSE](LICENSE) for the complete license terms and attribution information.

---

## Author

**Abhay Vijayan P.**

BSc Computer Science Graduate | Python Developer | AI and Full-Stack Development Enthusiast

- GitHub: [abhayvijayanp05-dev](https://github.com/abhayvijayanp05-dev)
- LinkedIn: [Abhay Vijayan](https://www.linkedin.com/in/abhay-vijayan-p-a712603a7/)

---

**Project:** EMOTIQ — AI-Powered Emotion Detection Web Application

**Built with:** Python, Flask, JavaScript, and IBM Watson NLP.
