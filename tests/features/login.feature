Feature: login
@smoke
Scenario: successfull login
Given user is on login page 
When user login with valid credentials
Then user should see dashboard
