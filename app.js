let btn =document.getElementById("btn");
let put=btn.addEventListener("click" , function () {
    let inp =document.getElementById("hello").value;
    let unorder=document.getElementById("unorder")
    let ele =document.createElement("li")
    ele.textContent=inp
    
    if(inp === ""){
        alert("plz enter text")
    }else{
        unorder.appendChild(ele)
    }
})