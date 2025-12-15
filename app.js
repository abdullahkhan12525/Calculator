var result = document.getElementById("result")

function number(n){

    result.value += n

}
function equal() {
    
result.value = eval(result.value)


}

function clear1(){

    result.value = ""
}

function deleteFunc (){

    result.value = result.value.slice(0,result.value.length-1)
}

document.addEventListener("keydown",function(e){

    if(e.key=="Enter"){

        e.preventDefault()
        result.value = eval(result.value)

    }
})

function op() {
    if (result.value !== "") {
        result.value = eval(result.value) / 100
    }
}