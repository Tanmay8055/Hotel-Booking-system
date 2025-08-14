const exp=require("express")
const app=exp()
const users=require("./routes/user.js")
const posts=require("./routes/post.js")
// const cookieParser=require("cookie-parser")
const session=require("express-session")
const path=require("path")
const flash=require("connect-flash")
const { name } = require("ejs")


app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))
const sessionOptions={secret:"mysupersecretstring",resave:false,saveUninitialized:true}
app.use(session(sessionOptions))
app.use(flash())



app.get("/register",(req,res)=>{
    let {name="anonymus"}=req.query
    req.session.name=name
    if(name=="anonymus"){
        req.flash("error","user not registered")
    }else{
        req.flash("success","user registered successfully!")
    }
    
    res.redirect("/hello")
})

app.get("/hello",(req,res)=>{
    res.render("page.ejs",{name:req.session.name,msg:req.flash("success"),err:req.flash("error")})
})
// app.get("/reqcount",(req,res)=>{
//     if(req.session.count){
//         req.session.count++
//     }else{
//         req.session.count=1
//     }
//     res.send(`You sent request ${req.session.count} times`)
// })

// app.use(cookieParser("secretcode"))

// app.get("/getsignedcookie",(req,res)=>{
//     res.cookie("made-in","India",{signed:true})
//     res.send("signed cookie sent")
// })

// app.get("/verify",(req,res)=>{
//     console.log(req.signedCookies)
//     res.send("verified")
// })

// app.get("/getcookies",(req,res)=>{
//     res.cookie("greet","hello")
//     res.cookie("madIn","India")
//     res.send("sent you some cookies!")
// })

// app.get("/",(req,res)=>{
//     console.dir(req.cookies)
//     res.send("Hi,I am root")
// })

// app.use("/posts",users)
// app.use("/posts",posts)

app.listen(3000,()=>{
    console.log("listening")
})