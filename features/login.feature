

Feature:Login Functionality
Scenario:Login with valid credentials
Given user is on login page
When user enters valid username and password
And click on login button
Then user should navigate to home page


Scenario:Login with invalid credentials
Given user is on login page
When user enters invalid username "standard_user1" and correct password "secret_sauce"
And click on login button
Then user should not navigate to home page