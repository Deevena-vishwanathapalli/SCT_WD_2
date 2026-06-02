let ac = document.getElementById("ac");
let result = document.getElementById("result");
let arr = []; 
let temp = "";
let addition = 0;
let res;

function clearResult(){
   result.textContent = "0";
   arr.splice(0,arr.length);
}


function one(){
    arr.push(1);
    result.textContent = arr.join("");
}

function two(){
    arr.push(2);
    result.textContent = arr.join("");
}

function three(){
    arr.push(3);
    result.textContent = arr.join("");
}

function four(){
    arr.push(4);
    result.textContent = arr.join("");
}

function five(){
    arr.push(5);
    result.textContent = arr.join("");
}  

function six(){
    arr.push(6);
    result.textContent = arr.join("");
}

function seven(){
    arr.push(7);
    result.textContent = arr.join("");
}

function eight(){
    arr.push(8);
    result.textContent = arr.join("");
}

function nine(){
    arr.push(9);
    result.textContent = arr.join("");
}

function zero(){
    arr.push(0);
    result.textContent = arr.join("");
}

function add(){
        if(arr[arr.length-1] != "+" && arr[arr.length-1] != "-" && arr[arr.length-1] != "*" && arr[arr.length-1] != "/" && arr[arr.length-1] != "%" && arr[arr.length-1] != "."){
            arr.push("+");
            result.textContent = arr.join("");
        }
}

function sub(){
    if(arr[arr.length-1] != "+" && arr[arr.length-1] != "-" && arr[arr.length-1] != "*" && arr[arr.length-1] != "/" && arr[arr.length-1] != "%" && arr[arr.length-1] != "."){
    arr.push("-");
    result.textContent = arr.join("");
    }
}

function mul(){
    if(arr[arr.length-1] != "+" && arr[arr.length-1] != "-" && arr[arr.length-1] != "*" && arr[arr.length-1] != "/" && arr[arr.length-1] != "%" && arr[arr.length-1] != "."){
    arr.push("*");
    result.textContent = arr.join("");
    }
}

function div(){
    if(arr[arr.length-1] != "+" && arr[arr.length-1] != "-" && arr[arr.length-1] != "*" && arr[arr.length-1] != "/" && arr[arr.length-1] != "%" && arr[arr.length-1] != "."){
    arr.push("/");
    result.textContent = arr.join("");
    }
}

function modulo(){
    if(arr[arr.length-1] != "+" && arr[arr.length-1] != "-" && arr[arr.length-1] != "*" && arr[arr.length-1] != "/" && arr[arr.length-1] != "%" && arr[arr.length-1] != "."){
    arr.push("%");
    result.textContent = arr.join("");
    }
}

function del(){
    arr.pop();
    if(arr.length == 0){
    result.textContent = "0";
    }
    else{
        result.textContent = arr.join("");
    }
}

function dot(){
    if(arr[arr.length-1] != "+" && arr[arr.length-1] != "-" && arr[arr.length-1] != "*" && arr[arr.length-1] != "/" && arr[arr.length-1] != "%" && arr[arr.length-1] != "."){
    arr.push(".");
    result.textContent = arr.join("");
    }
}

function zz(){
    if(arr[arr.length-1] != "+" && arr[arr.length-1] != "-" && arr[arr.length-1] != "*" && arr[arr.length-1] != "/" && arr[arr.length-1] != "%" && arr[arr.length-1] != "."){
    arr.push("00");
    result.textContent = arr.join("");
    }
}


function eq(){
    try{
        let expression = arr.join("");
        let res = eval(expression);

        result.textContent = res;

        arr = [res];
    }
    catch(error){
        result.textContent = "Error";
    }
}