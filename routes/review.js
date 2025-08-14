// const exp=require("express")
// const router=exp.Router({mergeParams:true})
// const wrapAsync=require("../utils/wrapAsync.js")
// const expError=require("../utils/expError.js")
// const {reviewSchema}=require("../schema.js")
// const Review=require("../models/review.js")
// const Listing=require("../models/listing.js")


// const validateReview=(req,res,next)=>{
//     let {error}=reviewSchema.validate(req.body) 
//     if(error){
//         throw new ExpressError(400,error)
//     }
//     else{
//         next()
//     }
// }


// //reviwes
// //post review route
// router.post("/",validateReview,wrapAsync(async (req, res) => {
//     try {
//         let listing = await Listing.findById(req.params.id);
//         if (!listing) {
//             return res.status(404).send("Listing not found");
//         }
//         let newReview = new Review(req.body.review);

//         listing.reviews.push(newReview);

//         await newReview.save();
//         await listing.save();
//         res.redirect(`/listings/${listing._id}`)
        
//     } catch (error) {
//         console.error("Error saving review:", error);
//         res.status(500).send("Internal Server Error");
//     }
    
    
// }));


// //Delete review route
// router.delete("/:reviewId",wrapAsync(async (req,res)=>{
//     try{
//         let {id,reviewId}=req.params
//     await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}})
//     await Review.findByIdAndDelete(reviewId)
//     res.redirect(`/listings/${id}`)
//     }catch(err){
//         console.error("Error saving review:", error);
//         res.status(500).send("Internal Server Error");
//     }
    
// }))

// module.exports=router


const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/expError");
const Review = require("../models/review.js");
const Listing = require("../models/listing");
const mongoose = require("mongoose");
const {validateReview, isLoggedin,isReviewAuthor}=require("../middleware.js")




// Middleware: Validate MongoDB ObjectIds
const validateObjectId = (req, res, next) => {
    const { id, reviewId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id) || (reviewId && !mongoose.Types.ObjectId.isValid(reviewId))) {
        return res.status(400).send("Invalid ID format");
    }
    next();
};

// POST: Create a new review
router.post("/",isLoggedin, validateReview, wrapAsync(async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found");
    }
    const newReview = new Review(req.body.review);
    newReview.author=req.user._id//hum chahte hai ki review ke upar loged in user ka naam likha ho
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    req.flash("success","New Listing created!")
    res.redirect(`/listings/${listing._id}`);
}));

// DELETE: Remove a review
// router.delete("/:reviewId", validateObjectId, wrapAsync(async (req, res) => {
//     const { id, reviewId } = req.params;
//     await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
//     await Review.findByIdAndDelete(reviewId);

//     res.redirect(`/listings/${id}`);
// }));
router.delete("/:reviewId",isLoggedin,isReviewAuthor,wrapAsync(async (req, res) => {
    const { id, reviewId } = req.params;

   
    // Should not be undefined

    const listing = await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    if (!listing) {
        throw new ExpressError(404, "Listing not found");
    }

    const review = await Review.findByIdAndDelete(reviewId);
    if (!review) {
        throw new ExpressError(404, "Review not found");
    }
    req.flash("success","review successfully deleted")

    res.redirect(`/listings/${id}`);
}));




module.exports = router;
