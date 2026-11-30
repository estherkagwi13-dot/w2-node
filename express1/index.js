//express are library/framework used to built on top of node.js to make creating web servers much easier
import express from 'express'
//npm i chalk 
import chalk from 'chalk'
const app = express()
//endpoint=>url path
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
    {id:1,name:'Anna', age:20},
    {id:2,name:'Marie', age:22},
    {id:3, name:'Stacy', age:23},
    {id:4,name:'Steff', age:24}
]
app.get('/all',(req,res)=>{
    res.json(profiles)
})



//START HERE
app.get('/profiles/:id',(req,res)=>{
    const{id}=req.params //destructuring=>pulling a value off an object
})
//server started at port 3002
app.listen(3002, () => {
    console.log(chalk.magenta('server is running on http://localhost:3002'))
})
