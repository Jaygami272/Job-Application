const db=require('../configs/db');

let addtechnologyknown=function(tech,callback){
    db.query("insert into technologies_known(applicant_id,technology_id,levels) values ? ",[tech],callback);
}

module.exports={
    addtechnologyknown
}