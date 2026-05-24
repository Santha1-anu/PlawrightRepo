Feature:Inventory Page
Scenario: verify inventory items found for different users
Given user is on application loginpage
When user logs in with username "<username>" and password "<password>"
Then user should see "<result>"
And Inventory item count should be "<count>"

Examples:
    |username       |password    |result        |count|
    |standard_user  |secret_sauce|Inventory Page|6    |
    |problem_user   |secret_sauce|Inventory Page|6    |
    |locked_out_user|secret_sauce|Error Message |0    |