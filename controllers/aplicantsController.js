const applicantmodel = require('../models/applicantsModel');
const educationmodel = require('../models/educationModel');
const workexperiencemodel = require('../models/workexperienceModel');
const languageknownmodel = require('../models/languageknownModel');
const technologyknownmodel = require('../models/technologyknowModel');
const reference_contactmodel = require('../models/reference_contactModel');
const preferencemodel = require('../models/preferenceModel');
const technology_model = require('../models/technologyModel');
const language_model = require('../models/languageModel');
const countrymodel = require('../models/countryModel');
const statemodel = require('../models/stateModel');
const citymodel = require('../models/cityModel');


function insertapplicants(req, res) {

    const body = req.body;
    const eductioncount = req.body.coursename;
    const workexpcount = req.body.companyname;
    const referencecount = req.body.referencename;
    let edu_parentarray = [];
    let edu_childarray = [];
    let workexp_parentarray = [];
    let workexp_childarray = [];
    let language_parentarray = [];
    let language_childarray = [];
    let technology_parentarray = [];
    let technology_childarray = [];
    let reference_parentarray = [];
    let reference_childarray = [];


    const language = JSON.parse(body.langarray);
    const technology = JSON.parse(body.techarray);



    //call model method to add applicants details
    applicantmodel.addapplicant(body, (err, result) => {
        if (err) {
            console.log("Error generate while inserting applicants...", err);
        } else {
            console.log("Applicants Insert Successfully..");


            // create 2D array of Eductions
            for (let i = 0; i < eductioncount.length; i++) {
                edu_childarray.push(result.insertId, body.coursename[i], body.university[i], body.passingyear[i], body.percentage[i]);
                edu_parentarray.push(edu_childarray);
                edu_childarray = [];
            }


            // create 2D array of Work Experience
            for (let j = 0; j < workexpcount.length; j++) {
                workexp_childarray.push(result.insertId, body.companyname[j], body.designation[j], body.fromdate[j], body.todate[j]);
                workexp_parentarray.push(workexp_childarray);
                workexp_childarray = [];
            }
            // create 2D array of Reference Contact
            for (let n = 0; n < referencecount.length; n++) {
                reference_childarray.push(result.insertId, body.referencename[n], body.contact[n], body.relation[n]);
                reference_parentarray.push(reference_childarray);
                reference_childarray = [];
            }

            //create 2D array of languages
            for (let k = 0; k < language.length; k++) {
                language_childarray.push(result.insertId, language[k].language_id, language[k].readlang, language[k].writelang, language[k].speaklang);
                language_parentarray.push(language_childarray);
                language_childarray = [];
            }

            //create 2D array of technology
            for (let m = 0; m < technology.length; m++) {
                technology_childarray.push(result.insertId, technology[m].technology_id, technology[m].level);
                technology_parentarray.push(technology_childarray);
                technology_childarray = [];
            }

            //Try to insert education data
            educationmodel.addeducation(edu_parentarray, (err, result) => {
                if (err) {
                    console.log("Error occure in eduction table" + err);
                } else {
                    console.log("Education Insert Successfully..");

                }

            });

            //Try to insert Work experience data
            workexperiencemodel.addworkexperience(workexp_parentarray, (err, result) => {
                if (err) {
                    console.log("Error occure in work experience table");
                } else {
                    console.log("work experience Insert Successfully..");

                }
            });



            languageknownmodel.addlanguageknown(language_parentarray, (err, result) => {
                if (err) {
                    console.log("Error occure in language table");
                } else {
                    console.log("language Insert Successfully..");
                }
            });

            technologyknownmodel.addtechnologyknown(technology_parentarray, (err, result) => {
                if (err) {
                    console.log("Error occure in tecnology_known table");
                } else {
                    console.log("technology_known Insert Successfully..");
                }
            });

            reference_contactmodel.addreference(reference_parentarray, (err, result) => {
                if (err) {
                    console.log("Error occure in reference contact table");
                } else {
                    console.log("reference contact Insert Successfully..");
                }
            });

            preferencemodel.addpreference(result.insertId, body, (err, result) => {
                if (err) {
                    console.log("Error occure in preference table", err);
                } else {
                    console.log("preference Insert Successfully..");
                    res.redirect('/viewapplicants');
                }
            });



        }


    });



}


function retriveapplicants(req, res) {
    applicantmodel.getapplicants((err, result) => {
        if (err) throw err;

        res.render('job_application_all_applicant', { result });
    });
}

function deleteapplicants(req, res) {
    let id = req.query.id;

    applicantmodel.deleteapplicants(id, (err, result) => {
        if (err) throw err;

        res.redirect('/viewapplicants');
    });
}

function retriveapplicantdetail(reqs, res) {
    let ids = reqs.query.id;

    applicantmodel.getapplicantinfromation(ids, (err, applicants, educations, experience, languages, technology, contact_reference, preferance, ids) => {
        if (err) {
            console.log("error while retrive " + err);
        };


        res.render('applicant_details', { applicants, educations, experience, languages, technology, contact_reference, preferance, ids });

    });
}

function editapplicantdeatil(req, res) {
    let id = req.query.id;

    let technology;
    let result;
    let country;
    let state;
    let city;
    technology_model.gettechnology((err, data) => {
        technology = data;
    });
    language_model.getlanguage((err, results) => {
        if (err) {
            console.log("error occure while fetch languages");
        }
        result = results

    });

    countrymodel.getcountry((err, countries) => {
        if (err) {
            console.log("error occure while fetch Country");
        }
        country = countries;
    });



    applicantmodel.getapplicantinfromation(id, (err, applicants, educations, experience, languages, technologys, contact_reference, preferance, id) => {
        if (err) {
            console.log("error while retrive " + err);
        };


        statemodel.getstate(applicants[0].country_id, (err, states) => {
            if (err) {
                console.log("error occure while fetch State");
                return;
            }
            state = states;

            citymodel.getcity(applicants[0].state_id, (err, cities) => {
                if (err) {
                    console.log("error occure while fetch City");
                    return;
                }
                city = cities;
                // console.log(technologys);
                // return;
                 res.render('edit_applicant', { applicants, educations, experience, languages, contact_reference, preferance, technology, result, technologys, id, country, state, city });

            });
        });


    });
}

function updateapplicant(req, res) {
    let id = req.query.id;
    const body = req.body;

    const eductioncount = req.body.coursename;
    const workexpcount = req.body.companyname;
    const referencecount = req.body.referencename;
    let edu_parentarray = [];
    let edu_childarray = [];
    let workexp_parentarray = [];
    let workexp_childarray = [];
    let language_parentarray = [];
    let language_childarray = [];
    let technology_parentarray = [];
    let technology_childarray = [];
    let reference_parentarray = [];
    let reference_childarray = [];


    const language = JSON.parse(body.langarray);
    const technology = JSON.parse(body.techarray);


    applicantmodel.deleteapplicants(id, (err, result) => {
        if (err) {
            console.log("error occure when call update applicants in delete method..  ");
        };

        //call model method to update applicants details
        applicantmodel.addapplicant(body, (err, result) => {
            if (err) {
                console.log("Error generate while inserting applicants...", err);
            } else {
                console.log("Applicants Details Update Successfully..");


                // create 2D array of Eductions
                for (let i = 0; i < eductioncount.length; i++) {
                    edu_childarray.push(result.insertId, body.coursename[i], body.university[i], body.passingyear[i], body.percentage[i]);
                    edu_parentarray.push(edu_childarray);
                    edu_childarray = [];
                }

                // create 2D array of Work Experience
                for (let j = 0; j < workexpcount.length; j++) {
                    workexp_childarray.push(result.insertId, body.companyname[j], body.designation[j], body.fromdate[j], body.todate[j]);
                    workexp_parentarray.push(workexp_childarray);
                    workexp_childarray = [];
                }
                // create 2D array of Reference Contact
                for (let n = 0; n < referencecount.length; n++) {
                    reference_childarray.push(result.insertId, body.referencename[n], body.contact[n], body.relation[n]);
                    reference_parentarray.push(reference_childarray);
                    reference_childarray = [];
                }

                //create 2D array of languages
                for (let k = 0; k < language.length; k++) {
                    language_childarray.push(result.insertId, language[k].language_id, language[k].readlang, language[k].writelang, language[k].speaklang);
                    language_parentarray.push(language_childarray);
                    language_childarray = [];
                }

                //create 2D array of technology
                for (let m = 0; m < technology.length; m++) {
                    technology_childarray.push(result.insertId, technology[m].technology_id, technology[m].level);
                    technology_parentarray.push(technology_childarray);
                    technology_childarray = [];
                }

                //Try to insert education data
                educationmodel.addeducation(edu_parentarray, (err, result) => {
                    if (err) {
                        console.log("Error occure in eduction table");
                    } else {
                        console.log("Education Details Update Successfully..");

                    }

                });

                //Try to insert Work experience data
                workexperiencemodel.addworkexperience(workexp_parentarray, (err, result) => {
                    if (err) {
                        console.log("Error occure in work experience table");
                    } else {
                        console.log("work experience Details Update Successfully..");

                    }
                });



                languageknownmodel.addlanguageknown(language_parentarray, (err, result) => {
                    if (err) {
                        console.log("Error occure in language table");
                    } else {
                        console.log("language Details Update Successfully..");
                    }
                });

                technologyknownmodel.addtechnologyknown(technology_parentarray, (err, result) => {
                    if (err) {
                        console.log("Error occure in tecnology_known table");
                    } else {
                        console.log("technology Details Update Successfully..");
                    }
                });

                reference_contactmodel.addreference(reference_parentarray, (err, result) => {
                    if (err) {
                        console.log("Error occure in reference contact table");
                    } else {
                        console.log("reference contact Details Update Successfully..");
                    }
                });

                preferencemodel.addpreference(result.insertId, body, (err, result) => {
                    if (err) {
                        console.log("Error occure in preference table", err);
                    } else {
                        console.log("preference Details Update Successfully..");

                        res.redirect('/viewapplicants');
                    }
                });



            }


        });


    });




}

module.exports = {
    insertapplicants,
    retriveapplicants,
    deleteapplicants,
    retriveapplicantdetail,
    editapplicantdeatil,
    updateapplicant

}