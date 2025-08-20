const homelist = (req, res) => {
 res.render('index', { title: 'BONTHA NIKHIL 23EG107E11 MY PROJECT IS E-COMMERCES ' });
};
const locationInfo = (req, res) => {
 res.render('index', { title: 'AIML-E' });
};
const addReview = (req, res) => {
 res.render('index', { title: 'Add review' });
};
module.exports = {
 homelist,
 locationInfo,
 addReview
};