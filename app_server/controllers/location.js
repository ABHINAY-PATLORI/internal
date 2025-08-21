const homelist = (req, res) => {
 res.render('index', { title: 'mr P Abhinay Reddy' });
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