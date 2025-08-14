const exp=require("express")
const router=exp.Router()

//Index-Users
router.get("/",(req,res)=>{
    res.send("get for user")
})
//show-users
router.get("/:id",(req,res)=>{
    res.send("get for id")
})

//post users 
router.post("/",(req,res)=>{
    res.send("post for user")
})

//delete users
router.delete("/:id",(req,res)=>{
    res.send("delete for user")
})

module.exports=router
