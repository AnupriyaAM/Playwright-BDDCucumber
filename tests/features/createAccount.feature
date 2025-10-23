Feature: Salesforce application

  Background:
    Given the user launches salesforce application
    When the user logged in and lands in salesforce homepage

  @TC_01 @Account_Creation
  Scenario Outline: User navigates to salesforce application and create a accounts
    When the user clicks "<Title>" from "<Navigation>" and navigates to new page
    Then the user fills in the account details "<Rating>", "<Type>", "<Industry>", "<Ownership>", "<BillingStreet>", "<BillingCity>", "<PostalCode>", "<BillingState>", "<BillingCountry>"
    Then user clicks on save button and validate the created account
    Examples:
      | Navigation | Title    | Rating | Type                 | Industry | Ownership | BillingStreet  | BillingCity | PostalCode | BillingState | BillingCountry |
      | Breadcrum  | Accounts | Warm   | Installation Partner | Banking  | Public    | Michael Street | Nagercoil   | 629004     | Tamil Nadu   | India          |

  @TC_02 @Lead_Creation
  Scenario Outline: User navigates to salesforce application and create a leads
    When the user clicks "<Title>" from "<Navigation>" and navigates to new page
    Then the user fills in the leads details "<Salutation>"
    Then user clicks on save button and validate the created lead
    Examples:
      | Navigation | Title | Salutation |
      | Breadcrum  | Leads | Mr.        |

  @TC_03 @Contact_Creation
  Scenario Outline: User navigates to salesforce application and create a contact
    When the user clicks "<Title>" from "<Navigation>" and navigates to new page
    Then the user fills in the contact details "<Salutation>"
    Then user clicks on save button and validate the created lead
    Examples:
      | Navigation | Title | Salutation |
      | Breadcrum  | Contacts | Mr.        |