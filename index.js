import express from "express";
const port=3000;
const app=express();
app.use(express.static("public"));

app.get("/",(req,res)=>{
    res.render("index.ejs");
});
app.get("/grab",(req,res)=>{
    res.render("index.ejs",{message : "Grabing !!!"});
});
app.get("/drop",(req,res)=>{
    res.render("index.ejs",{message : "Droping !!!"});
});

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})