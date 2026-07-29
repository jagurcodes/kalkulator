const display = document.getElementById("display")
const buttons = document.querySelectorAll(".btn")

let input = "";

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        const value = button.textContent;

        if(value === "C"){
            input = ""
            display.textContent = "0"
        }

        else if(value === "="){

            try{
                input = eval(input).toString();
                display.textContent = input;
            }

            catch{
                display.textContent = "error";
                input = "";
            }
          }

          else if(value === "⌫"){
            input=input.slice(0,-1);

            if(input === ""){
                display.textContent = "0";
            } 
            else{
                display.textContent = input;
            }
          }

        else{

            input+= value;
            display.textContent = input;
        }
    });
});