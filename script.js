var h1=document.getElementsByClassName("fa-heart");
for (let i = 0; i < h1.length; i++) {
h1[i].addEventListener("click",foo);
function foo(){
    if(h1[i].style.color=="black"){
    h1[i].style.color="red";}
    else{
         h1[i].style.color="black";
    }
}
}
// ..................................................
var quant=document.getElementsByClassName("quantity");
var plus=document.getElementsByClassName("fa-plus-circle");
var minus=document.getElementsByClassName("fa-minus-circle");
var pri=document.getElementsByClassName("unit-price");
var sum=document.getElementsByClassName("total");


for (let i = 0; i < quant.length; i++) {
    let originpri=parseInt(pri[i].innerHTML);
plus[i].addEventListener("click",pl);
function pl(){
    let q=parseInt(quant[i].innerHTML);
    q++;
    quant[i].innerHTML = q;
    pri[i].innerHTML=originpri*q;
    pri[i].innerHTML=pri[i].innerHTML+" $";
updateTotal()
;  

}
minus[i].addEventListener("click",mi);
function mi(){
    let q=parseInt(quant[i].innerHTML);
    if(q>1){
        q--;
        quant[i].innerHTML = q;
    pri[i].innerHTML=originpri*q;
updateTotal();
    }
}
}

function updateTotal() {
    let t = 0;
    for (let i = 0; i < pri.length; i++) {
        if(quant[i].innerHTML>0){
            t += parseInt(pri[i].innerHTML);
        }
        
    }
    sum[0].innerHTML = t+" $";
    
    
}


// ................................................

var trsh=document.getElementsByClassName("fa-trash-alt");
var ca=document.getElementsByClassName("ca21");

for (let j = 0; j < ca.length; j++) {
trsh[j].addEventListener("click",del);
function del(){
    ca[j].remove();
}


}