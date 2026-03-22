const mongoose = require('mongoose');
const Chat = require("./models/chat.js")

main()
.then(()=>{console.log("connection is successfull")})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
let allchats = [
    {
    from:"neha",
    to:"priya",
    msg:"send me your exam sheets",
    created_at: new Date(),
},
    {
    from:"neha",
    to:"preeti",
    msg:"send me the notes of exam",
    created_at: new Date(),
},
    {
    from:"rohit",
    to:"mohit",
    msg:"Teach me the js callbacks",
    created_at: new Date(),
},
    {
    from:"amit",
    to:"sumit",
    msg:"all the best",
    created_at: new Date(),
},
    {
    from:"annita",
    to:"ramesh",
    
    msg:"bring me some fruits",
    created_at: new Date(),
},
    {
    from:"tony",
    to:"peter",
    msg:"love you 3000",
    created_at: new Date(),
},

];
Chat.insertMany(allchats);