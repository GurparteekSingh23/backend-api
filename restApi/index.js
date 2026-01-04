const express=require('express');
const users=[]
const app=express();
app.use(express.json());
app.get('/',(req,res)=>{
    res.send('Hello World!');
})


app.get('/api/users',(req,res)=>{
    res.status(200).json(
        {status:true,
            members:["Alice","Bob","Charlie"]


        },
     
    );
});
    
app.post('/api/users/profile',(req,res)=>{
    const data=req.body;
    users.push(data);
    res.status(201).json({
         message:"User profile created successfully",
        data
    })
})
app.get('/api/users/profile',(req,res)=>{

    res.status(200).json(
        {
        count:users.length,
        users:users
        }
      
    )
})
app.get("/api/users/:id",(req,res)=>{
    const userId=req.params.id;
     res.json({
        message: "User fetched",
        userId: userId
    });
   
})


app.listen
(3000,()=>{
    console.log('Server is running on port 3000');
});
