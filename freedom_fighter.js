let pics=document.querySelectorAll("#pics img");
let fav=document.getElementById("favourites");
let actions=document.getElementById("actions");
let message=document.getElementById("message");
let counter=document.getElementById("counter");
let count=0;let total=pics.length;
function update(){counter.textContent="Remaining: "+(total-count);}
update();
pics.forEach((img,i)=>{
img.title=img.alt;
img.onclick=function(){
if(img.classList.contains("s"))return;
img.classList.add("s");
img.style.border="2px solid green";
fav.appendChild(img);
count++;
let li=document.createElement("li");
li.textContent="Moved "+img.src+" to favorites";
actions.appendChild(li);
message.textContent="Image "+(i+1)+" selected as favorite number "+count;
update();
if(count===total){message.textContent="All images have been selected!";}
};
});
fav.onclick=function(e){
if(e.target.tagName==="IMG"){
let img=e.target;
img.classList.remove("s");
img.style.border="";
document.getElementById("pics").appendChild(img);
count--;
let li=document.createElement("li");
li.textContent="Reverted "+img.src+" back to the main list";
actions.appendChild(li);
update();
}};