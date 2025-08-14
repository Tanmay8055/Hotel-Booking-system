const express = require("express");
const router = express.Router();
const user=require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const { route } = require("./user");
const passport = require("passport");//passport jo hai wo help karta hai ki yeh wala user pehle se hai ya nahi aur us kaam ko widdleware ke through karta hai
const {isLoggedin}=require("../middleware.js")//contains a middleware to check if the user is already loged in or not
const {savedRedirectUrl}=require("../middleware.js")
router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs")
})

router.post("/signup",wrapAsync(async(req,res)=>{
    try{
        let {username,email,password}=req.body;
        const newUser=new user({username,email})
        let r=await user.register(newUser,password)
        console.log(r)
        req.login(r,(err)=>{ //this method isiliye hai ki jab user signup kare to wo directly listings wale page me with logged in chale jaye
                if(err){
                    next(err)
                }
                req.flash("success","Welcome to Wanderlust")
                res.redirect("/listings")
        })
        
    }catch(e){
        req.flash("error",e.message)
        res.redirect("/signup")
    }

}))


router.get("/login",(req,res)=>{
     res.render("users/login.ejs")
})


//passport jo hai wo help karta hai ki yeh wala user pehle se hai ya nahi aur us kaam ko widdleware ke through karta hai
router.post("/login",savedRedirectUrl,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),wrapAsync(async(req,res)=>{
        req.flash("success","Welcome back to Wanderlust!")
        let redirectUrl=res.locals.redirectUrl || "/listings"
        res.redirect(redirectUrl)
}))
//local strategy use kar rahe hain, agar login request fail ho gaya to redirect honge and flash message bhi bhejenge


router.get("/logout",(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err)
        }
        req.flash("error","You are successfully logged out!")
        res.redirect("/listings")
    })
})
module.exports=router