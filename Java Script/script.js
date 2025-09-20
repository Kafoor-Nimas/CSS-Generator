document.addEventListener("DOMContentLoaded",()=>{
   
});
const allBorder=document.getElementById('all');
const all_value=document.getElementById("all_value");
const code=document.getElementById('code');
const container=document.querySelector(".container");
const btnCopy=document.getElementById('btnCopy');
const border_styleElement=document.getElementById("border_style");
const borderElement=document.getElementById("border");
const border_value=document.getElementById("border_value")
var all_radius=15;
var coding="Test";
var border_style="solid";
border_size=3;

function allBorderUpdate(){
    all_radius=allBorder.value;
    all_value.innerText=all_radius+"px";
    coding=`
    border-radius : ${all_radius}px;
    border: ${border_size}px ${border_style} red;
    `;
    code.value=coding;
    container.style.cssText=coding;
    border_size=borderElement.value;
    border_value.innerText=border_size+"px"
    

}

allBorder.addEventListener("change",allBorderUpdate);
allBorder.addEventListener("mousemove",allBorderUpdate);
btnCopy.addEventListener("click",()=>{
    document.querySelector('textarea').select();
    document.execCommand("copy");
    alert("Code Copied");

})
border_styleElement.addEventListener("change",function(){
    border_style=border_styleElement.value;
    allBorderUpdate();
});

borderElement.addEventListener("mousemove",allBorderUpdate);
borderElement.addEventListener("change",allBorderUpdate);


allBorderUpdate();

