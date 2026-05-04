const { body } = require("express-validator");

const validationrules = [
    body("fname").notEmpty().withMessage("First Name is require..")
        .trim()
        .isAlpha().withMessage("Enter valid First Name.."),

    body("lname").notEmpty().withMessage("Last Name is require..")
        .trim()
        .isAlpha().withMessage("Enter valid Last Name.."),

     body("designation1").notEmpty().withMessage("Designation is require..")
    .trim()
    .isAlpha().withMessage("Enter valid Designation.."),

    body("email").notEmpty().withMessage("Email is require..")
        .isEmail().withMessage("Enter valid email..."),

    body("country").isIn([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]).withMessage("Country must be from dropdown.."),

    body("state").isIn([1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
        31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
        41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
        51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
        61, 62, 63, 64, 65, 66, 67, 68, 69, 70,
        71, 72, 73, 74, 75, 76, 77, 78, 79]).withMessage("State must be from dropdown.."),

    body("city").isIn([1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
        31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
        41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
        51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
        61, 62, 63, 64, 65, 66, 67, 68, 69, 70,
        71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
        81, 82, 83, 84, 85, 86, 87, 88, 89, 90,
        91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101]).withMessage("city must be from dropdown.."),

    body("zipcode").notEmpty().withMessage("zipcode is require..")
        .isNumeric().withMessage("zip code must be numeric..")
        .isLength({ min: 6, max: 6 }).withMessage("zipcode has must be 6 digit long.."),

    body("phone_no").notEmpty().withMessage("Phone number is require ..")
        .isNumeric().withMessage("phone number must be numberic..")
        .isLength({ min: 10, max: 10 }).withMessage("phone number mus be 10 digit long.."),

    body("gender").notEmpty().withMessage("gender is require..")
        .isIn(["male", "female"]).withMessage("gender must be in Male and Female.."),

    body("relationship").isIn(['married', 'single']).withMessage("relationship must be in married,single."),

    body("dob").notEmpty().withMessage("Dob is require...")
        .isDate().withMessage("date must be a date ..."),

    body("coursename.*").notEmpty().withMessage("Course Name is require..")
        .isAlpha().withMessage("Enter valid course name.."),

    body("passingyear.*").notEmpty().withMessage("passingyear is require..")
        .isInt({ min: 1900 }).withMessage("Enter valid passingyear..")
        .isLength({ min: 4, max: 4 }).withMessage("Passing year must be 4 digit.."),

    body("university.*").notEmpty().withMessage("university is require..")
        .isAlpha().withMessage("Enter valid university."),

    body("percentage.*").notEmpty().withMessage("percentage is require..")
        .isFloat({ min: 0, max: 100 }).withMessage("Enter valid percentage."),

    body("companyname.*").notEmpty().withMessage("company name is require..")
        .isAlpha().withMessage("Enter valid company name."),

    body("designation.*").notEmpty().withMessage("designation is require..")
        .isAlpha().withMessage("Enter valid designation."),

    body("fromdate.*").notEmpty().withMessage("fromdate is require.."),

    body("todate.*").notEmpty().withMessage("todate is require.."),

    body("location").isArray({ min: 1 }).withMessage("select atleast on prefered location.."),

    body("notice").notEmpty().withMessage("Notice period is require.."),

    body("department").isIn(['devlopment', 'marketing', 'design']).withMessage("department must be from devlopment,marketing,design"),

    body("expactedctc").notEmpty().withMessage("Expacted ctc is require..")
        .isInt({ min: 0 }).withMessage("enter valid expactedctc.."),

    body("currentctc").notEmpty().withMessage("Current ctc is require..")
        .isInt({ min: 0 }).withMessage("enter valid Current ctc.."),

    body("expactedctc").notEmpty().withMessage("Expacted ctc is require..")
        .isInt({ min: 0 }).withMessage("enter valid expactedctc.."),
];

module.exports = {
    validationrules
}