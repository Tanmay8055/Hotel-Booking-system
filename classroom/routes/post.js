const exp=require("express")
const router=exp.Router()

//Index-Posts
router.get("/",(req,res)=>{
    res.send("get for posts")
})
//show-users
router.get("/:id",(req,res)=>{
    res.send("get for id")
})

//post users 
router.post("/",(req,res)=>{
    res.send("post for posts")
})

//delete users
router.delete("/:id",(req,res)=>{
    res.send("delete for posts")
})

module.exports=router