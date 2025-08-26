const express = require("express");

const app = express();

const port = 8080;

const path = require ("path");

app.set("view engine","ejs");

app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

app.use(express.urlencoded({extended:true}));

app.use(express.json());

const { v4: uuidv4 } = require('uuid');
// uuidv4(); 

const methodOverride = require("method-override");

// Look for a query string key named "_method"
app.use(methodOverride("_method"));



app.listen(port,()=>{

    console.log("port is listening at port",port);
})

let posts=[
    {id:uuidv4(),name:"umar",post:"i love Islam"},
    {id:uuidv4(),name:"abbas",post:"i love Islam"},
    {id:uuidv4(),name:"hassan",post:"i love Islam"},
    {id:uuidv4(),name:"ali",post:"i love Islam"}];


app.get("/posts",(req,res)=>{

    res.render("posts.ejs",{posts});
})

app.get("/posts/new",(req,res)=>{
    res.render("addpost.ejs");
})


app.post("/posts",(req,res)=>{
    let {name,post}=req.body;
    let id=uuidv4();
    posts.push({id,name,post});
    res.redirect("http://localhost:8080/posts")

})

app.get("/posts/:id",(req,res)=>{

    let {id}=req.params;
    // console.log(id)

    let post
  for(post of posts){
    if(post.id===id){
        post=post
        break;
    }
  }
  console.log(post)
  res.render("viewpost.ejs",{post})

})


app.patch("/posts/:id",(req,res)=>{

    let {id}=req.params;
    let {post}=req.body;
    // console.log(post) 

    let index=0
  for(let i=0;i<posts.length;i++){
    if(posts[i].id===id){
        index=i; 
        break;
    }
  }

//   console.log(index)

  posts[index].post=post;

res.redirect("http://localhost:8080/posts") 

})

app.get("/posts/:id/edit",(req,res)=>{

    let {id}=req.params;
    // console.log(id)
    let post
  for(post of posts){
    if(post.id===id){
        post=post
        break;
    }
  }
//   console.log(post)
res.render("edit.ejs",{post})

})


app.delete("/posts/:id",(req,res)=>{

    let {id}=req.params;
    // let {post}=req.body;
    // console.log(id) 

    let index=-1
  for(let i=0;i<posts.length;i++){
    if(posts[i].id===id){
        index=i; 
        break;
    }
  }

  

  console.log(index)

if(index>=0){
  for(let i=index;i<posts.length-1;i++){

    console.log(i)
    
    posts[i]=posts[i+1];
  }
  posts.length--;
}

res.redirect("http://localhost:8080/posts") 

})


// app.get("/posts/:id/delete",(req,res)=>{

//     let {id}=req.params;
//     // console.log(id)
//     let post
//   for(post of posts){
//     if(post.id===id){
//         post=post
//         break;
//     }
//   }
//   console.log(post)
// res.render("edit.ejs",{post})

// })