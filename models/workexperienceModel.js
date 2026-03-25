const db=require('../configs/db');

function addworkexperience(experience,callback){
            db.query("insert into work_experience(applicant_id,company_name,designation,from_date,to_date) values ?  ",[experience],callback);
}

module.exports={
    addworkexperience
}