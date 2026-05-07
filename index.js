const express=require('express');
const app=express();
const cors=require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
const port =process.env.PORT || 5000;

app.use(cors());
app.use(express.json())

const uri = `mongodb+srv://simpleCruduser:sB4KvzbCpkqZYWhv@cluster0.pucv9gs.mongodb.net/?appName=Cluster0`;

//simpleCruduser
//sB4KvzbCpkqZYWhv
//mongodb+srv://simpleCruduse:sB4KvzbCpkqZYWhv@cluster0.pucv9gs.mongodb.net/?appName=Cluster0


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const run =async()=>{

    try{
        await client.connect();
        const db=client.db('simpleCrude');
        const usersColaction=db.collection('users');

        app.get("/users",async(req,res)=>{
            const cors=usersColaction.find();
            const result=await cors.toArray();
            res.send(result)

        })


         await client.db("admin").command({ ping: 1 });
         console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally{
        // await client.close()

    }

}
run().catch(console.dir);




app.get('/', (req,res)=>{
    res.send("The croude is running!");



})

app.listen(port,  ()=>{
    console.log(`The port is  running ${port}`)
});

