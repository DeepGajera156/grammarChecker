require('dotenv').config();
const { check, validationResult, oneOf } = require('express-validator');
var Common = require("../../../libraries/User.Common");

const InvalidParameter = function(errors) {
    var returnStr = "";
    errors.forEach(element => {
        // returnStr = returnStr == "" ? element.param + ": " + element.msg : returnStr + ", " + element.param + ": " + element.msg;
        returnStr = returnStr == "" ? element.msg : returnStr + ", " + element.msg;
    });
    return returnStr;
}

exports.correct_text = [
    check('text', 'Text is required').trim().notEmpty(),
    async(req, res, next) => {
           const errors = validationResult(req);
           if (!errors.isEmpty()) {
               var error_string = InvalidParameter(errors.array());
               return res.status(200).send(Common.ResFormat('3', process.env.NoAlert, error_string, '', {}));
           } 
           next();
       }
]

exports.generate_bullet_points = [
    check('text', 'Text is required').trim().notEmpty(),
    async(req, res, next) => {
           const errors = validationResult(req);
           if (!errors.isEmpty()) {
               var error_string = InvalidParameter(errors.array());
               return res.status(200).send(Common.ResFormat('3', process.env.NoAlert, error_string, '', {}));
           } 
           next();
       }
]
exports.summarize_text = [
    check('text', 'Text is required').trim().notEmpty(),
    async(req, res, next) => {
           const errors = validationResult(req);
           if (!errors.isEmpty()) {
               var error_string = InvalidParameter(errors.array());
               return res.status(200).send(Common.ResFormat('3', process.env.NoAlert, error_string, '', {}));
           } 
           next();
       }
]
exports.make_formal = [
    check('text', 'Text is required').trim().notEmpty(),
    async(req, res, next) => {
           const errors = validationResult(req);
           if (!errors.isEmpty()) {
               var error_string = InvalidParameter(errors.array());
               return res.status(200).send(Common.ResFormat('3', process.env.NoAlert, error_string, '', {}));
           } 
           next();
       }
]



