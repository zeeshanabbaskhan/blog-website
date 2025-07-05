const blog = require('../models/blog');


const addBlog = async (req, res) => {
    try {
        const { title, content } = req.body;
        const profilepicurl = req.file ? `/public/blogImages/${req.file.filename}` : null;
        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }

        const newBlog = await blog.create({
            title,
            content,
            ContentImg: profilepicurl,
            createdBy: req.user ? req.user._id : null
        });
        res.render('home', {
            blogs: [newBlog],
            user: req.user
        });
    }
    catch (error) {
        console.error("Error adding blog:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}

async function getMyBlogs(req, res) {
    try {
        if (!req.user || !req.user._id) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const blogs = await blog.find({ createdBy: req.user._id });


        res.render('my_blog', {
            blogs: blogs,
            user: req.user
        });



    } catch (error) {
        console.error("Error fetching blogs:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}

async function getBlogById(req, res) {
    try {


        const blogId = req.params.id;


        const blogData = await blog.findById(blogId).populate('comments.createdBy')
        if (!blogData) {
            return res.status(404).json({ message: "Blog not found" });
        }
        res.render('blog', {
            blog: blogData,
            user: req.user
        }
        )
    } catch (error) {
        console.error("Error fetching blog by ID:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }

}

async function getAllBlogs(req, res) {
    try {
        const blogs = await blog.find();
        res.render('home', {
            blogs: blogs,
            user: req.user
        });
    } catch (error) {
        console.error("Error fetching blogs:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}

async function addComment(req, res) {
    try {

        console.log(req.body);
        const { blogId, comment, userId } = req.body;
        if (!blogId || !comment || !userId) {
            return res.status(400).json({ message: "Blog ID, comment, and user ID are required" });
        }
        const updatedblog = await blog.findOneAndUpdate({ _id: blogId },
            {
                $push: {
                    comments: {
                        comment: comment,
                        createdBy: userId
                    }
                }
            },

        ).populate('comments').populate('comments.createdBy');
        console.log(updatedblog)


        res.render('blog', {
            blog: updatedblog,
            user: req.user,
        })
        // res.status(200).json({
        //     message: "Comment added successfully",
        //     blog: updatedblog
        // });
    }

    catch (error) {
        console.error("Error adding comment:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }


}
module.exports = {
    addBlog,
    getMyBlogs,
    getBlogById,
    getAllBlogs,
    addComment
}
