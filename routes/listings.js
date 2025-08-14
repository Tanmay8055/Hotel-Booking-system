const exp=require("express")
const router=exp.Router()
const wrapAsync=require("../utils/wrapAsync.js")
const Listing=require("../models/listing.js")
const {isLoggedin,isOwner,validateListing}=require("../middleware.js")
const multer  = require('multer')
const {storage}=require("../cloudconfig.js")
// const upload = multer({ dest: 'uploads/' })
const upload=multer({storage}) 






//Index route
router.get("/",async (req,res)=>{
    const result=await Listing.find({})
    res.render("listings/index.ejs",{result})
    
})
//New route
router.get("/new",isLoggedin,(req,res)=>{
    
    res.render("listings/new.ejs")
})

//Create route
router.post("/",isLoggedin,upload.single('listing[image]'),wrapAsync(async(req,res)=>{
        let url=req.file.path
        let filename=req.file.filename
        // console.log(url,"..",filename)
        const result=new Listing(req.body.listing)
        result.owner=req.user._id;  
        result.image={url,filename}
        await result.save()
        req.flash("success","New Listing created!")
        res.redirect("/listings")
}))


//Edit route
router.get("/:id/edit",isLoggedin,isOwner,wrapAsync(async(req,res)=>{
    let {id}=req.params
    const result=await Listing.findById(id)
    let originalImage=result.image.url
    originalImage=originalImage.replace("/upload","/upload/h_300,w_250")
    res.render("listings/edit.ejs",{result,originalImage})
}))

//Update route
router.put("/:id",isLoggedin,isOwner,upload.single('listing[image]'),validateListing,isLoggedin,wrapAsync(async(req,res)=>{
    let {id}=req.params
    let result=await Listing.findByIdAndUpdate(id,{...req.body.listing})
    if(req.file){
        let url=req.file.path
        let filename=req.file.filename
        result.image={url,filename}
        await result.save();
    }
    req.flash("success","Listing updated!")
    res.redirect(`/listings/${id}`)
}))

//delete route
router.delete("/:id",isLoggedin,isOwner,wrapAsync(async(req,res)=>{
    let {id}=req.params
    await Listing.findByIdAndDelete(id)
    req.flash("success","Listing deleted!")
    res.redirect("/listings")
}))


//Show route
router.get("/:id", wrapAsync(async (req, res) => {
    const { id } = req.params;
    const result = await Listing.findById(id).populate({
        path:"reviews",
        populate:{
            path:"author"
        }
}).populate("owner");  // Make sure reviews are populated

    if (!result) {
        req.flash("error","Listing you requested for does not exist")
        res.redirect("/listings")
    }
    res.render("listings/show.ejs", { result });  // Ensure you're passing 'result' to the view
}));
    

module.exports=router
