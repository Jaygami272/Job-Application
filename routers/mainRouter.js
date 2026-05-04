const express=require('express');
const router=express.Router();
const applicantcontroller=require('../controllers/aplicantsController');
const language_model=require('../models/languageModel');
const technology_model=require('../models/technologyModel');
const countrymodel=require('../models/countryModel');
const statemodel=require('../models/stateModel');
const citymodel=require('../models/cityModel');
const middleware=require("../middlewares/validate");
const rules=require("../validationrules/formvalidation");
router.post('/insertapplicant',rules.validationrules,middleware.validates,applicantcontroller.insertapplicants);

router.post('/editinformation/updateapplicant',applicantcontroller.updateapplicant);

router.get('/viewapplicants',applicantcontroller.retriveapplicants);

router.get('/deleteinformation',applicantcontroller.deleteapplicants);

router.get('/viewinformation',applicantcontroller.retriveapplicantdetail);

router.get('/editinformation',applicantcontroller.editapplicantdeatil);

router.get('/applicationform',(req,res)=>{
        let technology;
        let country;
        technology_model.gettechnology((err,data)=>{
                technology=data;
        });

        countrymodel.getcountry((err,data)=>{
                country=data;
        });

        language_model.getlanguage((err,result)=>{
                if(err){
                        console.log("error occure while fetch languages")
                }else{
                       
                        res.render('job_application_form',{result,technology,country});
                }
                 
        });
       
});

router.get('/getstate',(req,res)=>{
        
        statemodel.getstate(req.query.country,(err,states)=>{
                res.json(states);
        });
});

router.get('/getcity',(req,res)=>{
        citymodel.getcity(req.query.state,(err,cities)=>{
                
                res.json(cities);
        });
});
       
module.exports = router;