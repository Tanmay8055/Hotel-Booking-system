const Listing=require("./models/listing")
const {listSchema,reviewSchema}=require("./schema.js")
const expError=require("./utils/expError.js")
const Review=require("./models/review.js")




module.exports.isLoggedin=(req,res,next)=>{
    //req.originalUrl ka use hai->
    //  hamare website me maan lo ki user loged in nahi hai aur add listing karta hai to website hamara
    // login page me lekar jayega and login hote he hame all listing page me ana padta hai laikin hume to addlisting ke page me ana tha
    // isliye hum "req.original" ka use karte hai taki wapas wahi aye
    // yeh hum redirect ke through bhi karte lekin wo har kisi ke option me add karna padta
    if(!req.isAuthenticated()){//this method checks wether user is logged in or not, to check->try to click on add listing without loging in 
        req.session.redirectUrl=req.originalUrl
        req.flash("error","You must be logged in to create listing!")
        res.redirect("/login")
    }
    next();
}

module.exports.savedRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl
    }
    next();
}

module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params
    let listing=await Listing.findById(id)
    if(!listing.owner._id.equals(res.locals.currentuser._id)){ //agar hamra listing ka owner ke bina koi bhi edit karne ayega to edit nahi kar payega us listing ko
        req.flash("error","You are not the owner of this listing")
        return res.redirect(`/listings/${id}`)
    }
    next()
}

module.exports.validateListing=(req,res,next)=>{
    let {error}=listSchema.validate(req.body) 
    if(error){
        throw new ExpressError(400,error)
    }
    else{
        next()
    }
}

// Middleware: Validate review data
module.exports.validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        throw new ExpressError(400, error.details.map(err => err.message).join(", "));
    }
    next();
};

//wahi review ko delete kare jo create kiya hai
module.exports.isReviewAuthor=async(req,res,next)=>{
    let {id,reviewId}=req.params
    let review=await Review.findById(reviewId)
    if(!review.author.equals(res.locals.currentuser._id)){ //agar hamra listing ka owner ke bina koi bhi edit karne ayega to edit nahi kar payega us listing ko
        req.flash("error","You are not the author of this listing")
        return res.redirect(`/listings/${id}`)
    }
    next()
}