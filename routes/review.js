const express = require("express");
const router = express.Router({ mergeParams: true });
const ExprssError = require("../utils/ExpressError.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {
  validateReview,
  isLoggedIn,
  isReviewAuthor,
} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");
const review = require("../models/review.js");

//Validate Review
// const validateReview = (req, res, next) => {
//     let { error } = reviewSchema.validate(req.body);
//     if (error) {
//       let errMsg = error.details.map((el) => el.message).join(",");
//       throw new ExprssError(400, errMsg);
//     } else {
//       next();
//     }
//   };

///Reviews
//Post Route
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.createReview)
);

//delete review rout

router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor, 
  wrapAsync(reviewController.destroyReview)
);

module.exports = router;
