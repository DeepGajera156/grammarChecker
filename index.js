var express = require('express');
var router = express.Router();
var Grammar = require('./GrammarCheck.Controller');
const validator = require("./validator");

router.post('/correct_text', validator.correct_text, Grammar.correct_text);
router.post('/summarize_text', validator.summarize_text, Grammar.summarize_text);
router.post('/make_formal', validator.make_formal, Grammar.make_formal);
router.post('/generate_bullet_points', validator.generate_bullet_points, Grammar.generate_bullet_points);

module.exports = router;
