const db=require('../configs/db');

let addlanguageknown=function(language,callback){
    db.query("insert into languages_known(applicant_id,language_id,read_language,write_language,speak_language) values ? ",[language],callback);
}

module.exports={
    addlanguageknown
}