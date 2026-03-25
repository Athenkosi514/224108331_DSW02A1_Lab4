document.getElementById("compare-btn").onclick=function(){
let e=document.getElementById("expected").value.trim();
let a=document.getElementById("actual").value.trim();
let r=document.getElementById("result");
r.innerHTML="";
if(e===""&&a===""){let li=document.createElement("li");li.textContent="Please enter text in both areas";r.appendChild(li);return;}
let el=e.split("\n");let al=a.split("\n");let d=[];let m=Math.max(el.length,al.length);
for(let i=0;i<m;i++){if(el[i]!==al[i]){d.push("Line "+(i+1)+": "+(el[i]||"")+" != "+(al[i]||""));}}
if(el.length!==al.length){d.push("Different number of lines: expected "+el.length+" actual "+al.length);}
if(d.length>0){r.className="change";let h=document.createElement("li");h.textContent="Texts are different";r.appendChild(h);d.forEach(x=>{let li=document.createElement("li");li.textContent=x;r.appendChild(li);});}
else{r.className="nochange";let li=document.createElement("li");li.textContent="No differences found";r.appendChild(li);}};
document.getElementById("clear-btn").onclick=function(){
document.getElementById("expected").value="";
document.getElementById("actual").value="";
document.getElementById("result").innerHTML="";};