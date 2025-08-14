if(process.env.NODE_ENV!="production"){
    require('dotenv').config()
}   


const exp=require("express")
const app=exp()
const mongoose=require("mongoose")
const path=require("path")
const methodOverride=require("method-override")
const ejsMate=require("ejs-mate")
const expError=require("./utils/expError.js")
const { expression } = require("joi")
const session=require("express-session")
const flash=require("connect-flash")
const passport=require("passport")
const localStrategy=require("passport-local")
const User=require("./models/user.js")//model
const user=require("./routes/user.js")//routes folder
const listings=require("./routes/listings.js") //routes folder 
const reviews=require("./routes/review.js")//routes folder

app.use(methodOverride("_method"))
app.use(exp.json());
app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))
app.use(exp.urlencoded({extended:true}))
app.engine('ejs', ejsMate);
app.use(exp.static(path.join(__dirname,"/public")))

const dbUrl=process.env.ATLASDB_URL
main().then((res)=>{console.log("connection to DB")}).catch((err)=>{console.log(err)})

async function main() {
    await mongoose.connect(dbUrl);
}


const sessionOptions={
    secret:"mysecretsupercode",
    resave:"false",
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000
    }
}

// app.get("/",(req,res)=>{
//     res.send("Hello I am root")
// })
app.use(session(sessionOptions))
app.use(flash())

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()))//this line is to authenticate any kind of user 
passport.serializeUser(User.serializeUser())//to store user related info
passport.deserializeUser(User.deserializeUser())//to remove user related info


app.use((req,res,next)=>{
    res.locals.success=req.flash("success")
    res.locals.error=req.flash("error")
    res.locals.currentuser=req.user//this is to make login and signup when user is not logged in and when user is logged in show logout this we use in navbar.ejs
    next()
})


app.use("/listings",listings)//routes folder
app.use("/listings/:id/reviews",reviews)//routes folder
app.use("/",user)//routes folder

app.all("*",(req,res,next)=>{
    next(new expError(404,"Page Not Found!"))
})

app.use((err,req,res,next)=>{
    let{statusCode=500,message="Something went wrong"}=err
    res.status(statusCode).render("error.ejs",{message})
    // res.status(statusCode).send(message)
})

app.listen(8080,()=>{
    console.log(`port is listening to 8080`)
})