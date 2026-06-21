# GitHub Profile Analyzer API

## Overview

A Node.js and Express.js backend application that analyzes GitHub user profiles using the GitHub Public API and stores profile insights in a MySQL database.

## Tech Stack

* Node.js
* Express.js
* MySQL
* GitHub API

## Features

* Analyze GitHub profile by username
* Store profile information in MySQL
* Retrieve all analyzed profiles
* Retrieve profile by username

## API Endpoints

### Analyze GitHub Profile

POST /api/analyze

Request Body:

{
"username": "octocat"
}

### Get All Profiles

GET /api/profiles

### Get Profile By Username

GET /api/profiles/octocat

## Installation

1. Clone the repository

git clone <repository-url>

2. Install dependencies

npm install

3. Configure environment variables

DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=

4. Run the application

npm start

## Live API
Render Deployment URL: 
