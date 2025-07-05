const express = require('express');
const { addBlog, getMyBlogs,getAllBlogs, getBlogById, updateBlog, deleteBlog,addComment } = require('../controllers/blog');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = path.join(__dirname, '..', 'public', 'blogImages');
        // Create the directory if it doesn't exist
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

router.post('/add-blog',upload.single('image') ,addBlog);


router.get('/:id', getBlogById);
router.post('/add-comment',addComment)
// router.put('/update-blog/:id', updateBlog);
// router.delete('/delete-blog/:id', deleteBlog);
module.exports = router;