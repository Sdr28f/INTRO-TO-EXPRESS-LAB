const express = require('express');
const app = express();

app.use(express.static('public'));
/////////////route 1 ///////////////////
app.get('/',function(req,res){
    res.sendFile(__dirname + '/views/index.html')
});
////////////route 2 /////////////////////
app.get('/about', function(req,res){
    res.sendFile(__dirname + '/views/about.html')
});
///////////route 3 ////////////////////
app.get('/test', function(req,res){
    res.send('<p>Success!</p>')
});

app.listen(3000,()=>{
    console.log('App is working')
})