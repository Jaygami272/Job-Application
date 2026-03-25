const db=require('../configs/db');


function addeducation(education,callback){
db.query("insert into educations(applicant_id,course_name,university_board,passing_year,percentage) values ? ",[education],callback);
}


module.exports={
    addeducation
}