export const selectors = {
    url:{
        url: "https://login.salesforce.com/"
    },
    loginDetails: {
        userName: "anuamutha19@gmail.com",
        password: "Happy@1234"
    },
    login: {
        usernameField: "//input[@id='username']",
        PwdField: "//input[@id='password']",
        title:"Seller Home",
        continue_submit: "//input[@id='Login']"
    },
    appLauncher: "slds-icon-waffle",//class
    // saveBtn: `//button[text()='Save']`,
    search:{
    appOrItem: (appName: string) => `//mark[text()='${appName}']`,
    //a[@title = 'Accounts']
    titleItem: (appName: string) => `//a[@title ='${appName}']`,
    },
    breadCrumbs: {
        sport: "//span[text()='Sport']"
    },
    accounts: {
        //span//p[text()='Individuals']
        appName:(appName: string) => `//span//p[text()='${appName}']`,
        accountNameInput: `//label[text()='Account Name']//following::input[1]`,
        ratingDDBtn: "//label[text()='Rating']//following::button[1]",
        dropdownValueSelector: (data: string) => `//span[text()='${data}']`,
        accountNumberInput: `//label[text()='Account Number']//following::input[1]`,
        accountTypeDDBtn: "//label[text()='Type']//following::button[1]",
        industryDDBtn: `//label[text()='Industry']//following::button[1]`,
        Searchthis: `Search this list...`,
        ownershipDDBtn: `//label[text()='Ownership']//following::button[1]`,
        billingStreetInput: `//label[text()='Billing Street']//following::textarea[1]`,
        billingCityInput: "//label[text()='Billing City']//following::input[1]",
        postalCodeInput: `//label[text()='Billing Zip/Postal Code']//following::input[1]`,
        billingStateInput: `//label[text()='Billing State/Province']//following::input[1]`,
        billingCountryInput: "//label[text()='Billing Country']//following::input[1]",
        verificationText: `//slot//lightning-formatted-text[@slot='primaryField']`,
        closeTab: `a[title$ = 'Account'] + * + button`,
        saveBtn: `(//button[text()='Save'])[2]`
    },
    leads: {
        salutation: "button[name='salutation']",
        saluationValue: (value: string) => "span:text-is('" + value + "')",
        firstName: "//label[text()='First Name']//following::input[1]",
        lastName: "//label[text()='Last Name']//following::input[1]",
        company: "//label[text()='Company']//following::input[1]",
        verificationText: "slot[name='primaryField'] lightning-formatted-name",
        searchLeadInput: "div[class^='slds-form-element__control'] input",
        userId: (userName: string) => "//a[@title='" + userName + "']",
        expandBtn: "[class^='menu-button-item'] button",
        showAction:"(//div[contains(@class,'forceVirtualActionMarker')]/a)[1]",
        editLead:`//a/div[@title='Edit']`,
        phoneNumber:`//label[text()='Phone']//following::input[1]`,
        toastessage:`//span[contains(@class,'toastMessage')]`,
        deleteLead:`//a/div[@title='Delete']`
    },
    comments: {
        heading: "#section-heading",
        title: "#section-title"
    }

}