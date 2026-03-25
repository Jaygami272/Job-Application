const db = require('../configs/db');

const addapplicant = function (body, callback) {

    // Query for insert data inside applicants table
    db.query("insert into applicants(first_name,last_name,designation,address1,address2,email,country_id,state_id,city_id,zip_code,phone_no,gender,relationship_status,date_of_birth) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?)", [body.fname, body.lname, body.designation1, body.address1, body.address2, body.email, body.country, body.state,body.city, body.zipcode, body.phone_no, body.gender, body.relationship, body.dob], callback);

}

const getapplicants = function (callback) {
    db.query("select applicant_id,first_name,last_name,designation,email,phone_no from applicants", callback);
}

const deleteapplicants = function (id, callback) {
    db.query("delete from applicants where applicant_id = ?", [id], callback);
}
const getapplicantinfromation = function (ids, callback) {

    db.query(`select appl.applicant_id,appl.first_name,appl.last_name,appl.designation,appl.address1,appl.address2,appl.email,country.country_name,country.country_id,s.state_name,s.state_id,city.city_name,city.city_id,appl.zip_code,appl.phone_no,appl.gender,appl.relationship_status,appl.date_of_birth from applicants as appl 
        join states as s on appl.state_id=s.state_id 
        join countries as country on appl.country_id=country.country_id 
        join cities as city on appl.city_id=city.city_id  where appl.applicant_id = ?`, [ids], (err, applicants) => {
        if (err) {
            console.log("error in applicants" + err);
        };

        db.query("select course_name,university_board,passing_year,percentage from educations where applicant_id = ?",[ids], (err, educations) => {
            if (err) {
                console.log("error in education" + err);
            };

            db.query(`select lang.language_name,langknown.read_language,langknown.write_language,langknown.speak_language from languages_known as langknown 
            JOIN applicants as applicant on langknown.applicant_id=applicant.applicant_id 
            JOIN languages as lang on langknown.language_id=lang.language_id where langknown.applicant_id = ? `,[ids], (err, languages) => {
                if (err) {
                    console.log("error in language" + err);
                };
                
                db.query(`select tech.technology_name,techknown.levels from technologies_known as techknown
                        JOIN applicants as applicant on techknown.applicant_id=applicant.applicant_id
                        JOIN technologies as tech on techknown.technology_id=tech.technology_id where techknown.applicant_id = ? `,[ids], (err, technology) => {
                    if (err) {
                        console.log("error in technology" + err);
                    };

                    db.query(`select company_name,designation,from_date,to_date from work_experience where applicant_id = ?`, [ids], (err, experience) => {
                        if (err) {
                            console.log("error in work_experience" + err);
                        };

                        db.query(`select full_name,contact_number,relation from references_contact where applicant_id = ?`,[ids], (err, contact_reference) => {
                            if (err) {
                                console.log("error in references_contact" + err);
                            };

                            db.query(`select prefered_location,notice_period,department,expected_ctc,current_ctc from preferances where applicant_id = ?`, [ids], (err, preferance) => {
                                if (err) {
                                    console.log("error in preferances" + err);
                                };

                                callback(err,applicants, educations, experience, languages, technology, contact_reference, preferance,ids);
                                return;
                            });
                        })
                    });
                });
            });
        });


    });

}
module.exports = {
    addapplicant,
    getapplicants,
    deleteapplicants,
    getapplicantinfromation
}