const db=require('../configs/db');

function addreference(contactreferences,callback){
            db.query("insert into references_contact(applicant_id,full_name,contact_number,relation) values ?  ",[contactreferences],callback);
}

module.exports={
    addreference
}