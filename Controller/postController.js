const post = require("../model/postModel");

exports.addPost = async (req, res) => {
  try {
    let { topic, comment, createdAt } = req.body;

    let { userMail } = req.user;

    let uploadedImages = [];

    req.files.forEach((eachFile) => uploadedImages.push(eachFile.filename));
    console.log(uploadedImages);

    let existingPost = await review.findOne({ topic, userMail });

    if (topic && userMail && uploadedImages) {
      if (existingPost) {
        res
          .status(406)
          .json({ message: "You have already made a post for this topic" });
      } else {
        let newPost = new post({
          topic,
          comment,
          createdAt,
          userMail,
          uploadedImages,
        });
        await newPost.save();
        res.status(201).json(newPost);
      }
    } else {
      res.status(406).json({ message: "Please fill the form" });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};
