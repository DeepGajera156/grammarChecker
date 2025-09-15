require('dotenv').config();
const Common = require("../../../libraries/User.Common");
const Grammar = require("./GrammarCheck.Model");


exports.correct_text = async (req, res) => {
    Grammar.correct_text( req.body, (error, data) => {
        if (error != null) {
            console.log(error);
            res.status(200).send(Common.ResFormat('0', process.env.Toaster, 'Sorry, something went wrong; please check your internet connection or try again later.', '', {}));
        } else {
            res.status(200).send(Common.ResFormat(data.status, process.env.NoAlert, data.message, data.token, data.data));
        }
    });

};
exports.summarize_text = async (req, res) => {
    Grammar.summarize_text( req.body, (error, data) => {
        if (error != null) {
            console.log(error);
            res.status(200).send(Common.ResFormat('0', process.env.Toaster, 'Sorry, something went wrong; please check your internet connection or try again later.', '', {}));
        } else {
            res.status(200).send(Common.ResFormat(data.status, process.env.NoAlert, data.message, data.token, data.data));
        }
    });

};
exports.make_formal = async (req, res) => {
    Grammar.make_formal( req.body, (error, data) => {
        if (error != null) {
            console.log(error);
            res.status(200).send(Common.ResFormat('0', process.env.Toaster, 'Sorry, something went wrong; please check your internet connection or try again later.', '', {}));
        } else {
            res.status(200).send(Common.ResFormat(data.status, process.env.NoAlert, data.message, data.token, data.data));
        }
    });

};
exports.generate_bullet_points = async (req, res) => {
    Grammar.generate_bullet_points( req.body, (error, data) => {
        if (error != null) {
            console.log(error);
            res.status(200).send(Common.ResFormat('0', process.env.Toaster, 'Sorry, something went wrong; please check your internet connection or try again later.', '', {}));
        } else {
            res.status(200).send(Common.ResFormat(data.status, process.env.NoAlert, data.message, data.token, data.data));
        }
    });

};




