//express are library/framework used to built on top of node.js to make creating web servers much easier
import express from 'express'
//npm i chalk 
import chalk from 'chalk'
import e from 'express'
const app = express()
//middleware  =>express.json 
app.use(express.json())
//endpoint (url path)
app.get('/user', (req, res) => {
    res.json('list of users')//callback function
})
app.get('/about', (req, res) => {
    res.json('About vs')
})
app.get('/pictures', (req, res) => {
    res.json('pictures')
}
)

/**
 * .get=>fetches & reads data
 * .post=>creates new data
 * .put=>updates existing data
 * .delete=>removes data
 */
app.post('/user',(req,res)=>{
    res.json('created new user1')
})
app.put('/user',(req,res)=>{
    res.json('updated user')
})
app.delete('/user',(req,res)=>{
    res.json('deleted ')
})
//simulation db
const profiles=[
    {id:1,name:'Anna', age:20,followers:200},
    {id:2,name:'Marie', age:22, followers:300},
    {id:3, name:'Stacy', age:23, followers:400},
    {id:4,name:'Steff', age:24, followers:500},
    {id:5, name:'Grace',age:30,followers:100}
]
app.get('/all',(req,res)=>{
    res.json(profiles)
})

//practice on simulation db
//adding a  new user in simulation db
app.post('/profiles',(req,res)=>{
    const{name,age,followers}=req.body//req.body holds the values and the we destructure with const

    if(!name||!age||!followers){    
        return res.status(404).json({error:'add profile requirements'})
    }
    const newProfile={id: profiles.length + 1,name,age,followers}
    profiles.push(newProfile)

    res.status(201).json(newProfile)
})
//updating user details in simulation db
app.put('/profiles/:id',(req,res)=>{
    const id=req.params.id
    const profile=profiles.find((p)=>p.id===Number(id))
    const {name}=req.body
    if(!profile){
        return res.status(404).json({error:'profile id does not exist'})
    }
    profile.name=name
    res.json(profiles)  
})
//delete user from a simulation db
app.delete('/delete/:id',(req,res)=>{     
    const id=req.params.id
    const profileIndex=profiles.findIndex((p)=>p.id===Number(id))
    const deleteProfile=profiles.slice(profiles,-1) //slice
    
    if(profileIndex===-1){
    return res.status(404).json({error:'profile not available'})
}
    
    res.status(200).json({'message':"profile delete successfully"})
})
//getting by id
app.get('/profile/:id',(req,res)=>{
    const id =req.params.id //destructuring=>pulling a value off an object

const profile = profiles.find((p)=>p.id===Number(id))
if(!profile){
    return res.status(404).json({error:"Error profile not found"})//edited to match my project
}    
res.json(profile)
})

//getting by name=>params=>http://localhost:3002/profile/Steff
app.get('/profile/:name',(req,res)=>{
    const name=req.params.name
   // const {name}=req.query
    const filteredProfiles=profiles.filter((p)=>p.name===name)
    if(filteredProfiles.length===0){
        return res.status(404).json({error:'no profile under that name'})
    }
    res.json(filteredProfiles)
})
//getting name by query=>http://localhost:3002/profile?name=Anna
app.get('/profile',(req,res)=>{
     const {name}=req.query
    const filteredProfiles=profiles.filter((p)=>p.name===name)
    if(filteredProfiles.length===0){
        return res.status(404).json({error:'no profile under that name'})
    }
    res.json(filteredProfiles)
})

//server started at port 3002
app.listen(3002, () => {
    console.log(chalk.magenta('server is running on http://localhost:3002'))
})
