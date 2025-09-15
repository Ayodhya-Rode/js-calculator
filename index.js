const display = document.querySelector(".display input")
let currentVal = ""
let resetNext = false

function btnClick(val){
    if(resetNext){
        currentVal = ""
        resetNext =false
    }
    currentVal = currentVal + val
    display.value = currentVal
}

function operatorClick(val){

    const operators = ["+", "-", "*", "/", "%"]
    let lastChar = currentVal.slice(-1)

    if(operators.includes(lastChar)){
        currentVal = currentVal.slice(0,-1)+val
    }else{
        currentVal = currentVal + val
    }

    display.value = currentVal

}

function equalClick(val){
    try {
        currentVal = eval(currentVal).toString()
        display.value = currentVal
        resetNext = true
    } catch (error) {
        display.value = "Error"
        currentVal =""
    }
}

function allClick(val){
    currentVal = ""
    display.value = ""
}

function lastEleDelete(){
    currentVal = currentVal.slice(0,-1)
    display.value = currentVal
}

function reverseClick(){
   if(currentVal !==""){
      currentVal = (parseFloat(currentVal) * -1).toString();
      display.value = currentVal;
   }else{
      display.value="invalid try"
   }
}

function dotClick() {
    let lastChar = currentVal.slice(-1)
    if(lastChar !== "." && !isNaN(lastChar)) {
        currentVal += "."
        display.value = currentVal
    }
}

function percentClick() {
    if (currentVal !== "") {
        let lastOperatorIndex = Math.max(
            currentVal.lastIndexOf("+"),
            currentVal.lastIndexOf("-"),
            currentVal.lastIndexOf("*"),
            currentVal.lastIndexOf("/")
        );

        if (lastOperatorIndex === -1) {
            currentVal = (parseFloat(currentVal) / 100).toString();
        } else {
            let before = currentVal.slice(0, lastOperatorIndex + 1);
            let lastNumber = currentVal.slice(lastOperatorIndex + 1);

            if (lastNumber) {
                lastNumber = (parseFloat(lastNumber) / 100).toString();
                currentVal = before + lastNumber;
            }
        }

        display.value = currentVal;
    }
}
