let btn =document.getElementById("btn");
let put=btn.addEventListener("click" , function () {
    let inp =document.getElementById("hello");
    let value=inp.value
    let unorder=document.getElementById("unorder")
    let ele =document.createElement("li")
    ele.textContent=value

    
    if(value === ""){
        alert("plz enter text")
        return;
    }else{
        unorder.appendChild(ele)
    }

    // create cross button
    let cre = document.createElement("i");
    cre.className = "fa-solid fa-xmark"; 
    ele.appendChild(cre);

    // li remove 
    cre.addEventListener("click",function () {
        ele.remove()
    })
    inp.value=""
})