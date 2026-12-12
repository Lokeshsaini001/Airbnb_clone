const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const {validationreview,isLoggedin, isReviewAuthor}=require("../utils/middleware.js");
const Review=require("../models/review.js");
const Listing=require("../models/listing.js");
const reviewController=require("../controllers/reviews.js");



router.post("/",isLoggedin, validationreview ,wrapAsync(reviewController.createReview));

router.delete("/:reviewId",isLoggedin,isReviewAuthor,wrapAsync(reviewController.destroyReview));
module.exports=router;

