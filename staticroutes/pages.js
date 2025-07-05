const express = require('express');
const { getMyBlogs, getAllBlogs } = require('../controllers/blog');
const router = express.Router();

router.get('/', getAllBlogs)

router.get('/add-blog', (req, res) => {
    res.render('add_blog', {
        user: req.user

    });
});
router.get('/my-blog', getMyBlogs);


module.exports = router;