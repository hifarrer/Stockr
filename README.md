# Stock Analysis Website

This is a simple web application for stock analysis. It provides a frontend built with React and a backend built with Flask that fetches data from the [MarketStack API](https://marketstack.com/).

## Project Structure

-   `/backend`: Contains the Flask server.
-   `/frontend`: Contains the React application.

## How to Run

### Backend

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Create a `.env` file and add your MarketStack API key to it:
    ```
    MARKETSTACK_API_KEY=YOUR_API_KEY
    ```
3.  Install the Python dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Run the Flask server:
    ```bash
    python app.py
    ```
    The server will start on `http://localhost:5000`.

### Frontend

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install the npm dependencies:
    ```bash
    npm install
    ```
3.  Run the React application:
    ```bash
    npm start
    ```
    The application will start on `http://localhost:3000` and will be proxied to the backend.

## Note on Development Environment

During the development of this project, I encountered persistent issues with the sandbox environment that prevented me from installing dependencies (`npm` and `pip`) and running the application. As a result, the application has been developed but not fully tested in a running environment. You will need to follow the setup instructions above to run and test the application.
