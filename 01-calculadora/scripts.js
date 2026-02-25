(function() {
    "use strict";

    //atalho para pegar os elementos
    var el = function(element){
        if(element.charAt(0) === "#"){ //se o elemento for ID
            return document.querySelector(element);
        }

        return document.querySelectorAll(element); //se for um elemento comum
    };

    //variáveis
    var display = el("#display"), //tela da calculadora
        equals = el("#equals"), //botão de igual
        nums = el(".num"), //todos os botões de número
        ops = el(".ops"), //todos os botões de operador
        theNum = "", //número atual
        oldNum = "", //número anterior
        resultNum, //resultado da operação
        operator; //Batman

        //quando clicar no número, captura o numero atual

    var setNum = function(){
        if (resultNum){ //se o resultado já foi mostrado, limpa o display
            theNum = this.getAttribute("data-num");
            resultNum ="";
        } else { //senão adiciona para o número atual
            theNum += this.getAttribute("data-num");

        }

        display.innerHTML = theNum; //mostra o número no display
    };

    //quando clicar no operador, passa o número para o oldNum e salva o operador

    var moveNum = function(){
        oldNum = theNum;
        theNum = "";
        operator = this.getAttribute("data-ops");

        equals.setAttribute("data-result", "") //limpa o resultado do botão de igual
    };

    //quando clicar no igual, mostra o resultado

    var displayNum = function() {

        //converte string para números

        oldNum = parseFloat(oldNum);
        theNum = parseFloat(theNum);

        //executa a operação

        switch(operator){
            case "+":
                resultNum = oldNum + theNum;
                break;
            case "-":
                resultNum = oldNum - theNum;
                break;
            case "*":
                resultNum = oldNum * theNum;
                break;
            case "/":
                resultNum = oldNum / theNum;
                break;

            default:
                resultNum = theNum;
        }

        //se o resultado for infinito ou não for um número

        if (!isFinite(resultNum)){
            if (isNaN(resultNum)){ //se o resultado não for um numero ex: clicar 2 vezes no operador
                resultNum = "Parabéns, tu quebrou a parada!";
                
                el('#calculadora').classList.add("broken"); //"quebra" a calculadora
                el('#reset').classList.add("show"); //mostra o botão de reset

            }
        }

        display.innerHTML = resultNum; //mostra o resultado no display
        equals.setAttribute("data-result", resultNum); 

        //reseta o oldNum e mantém o resultado
        oldNum = 0;
        theNum = resultNum;
    };

    //Quando o Clear for pressionado, reseta TUDO

    var clearAll = function(){
        oldNum = "";
        theNum = "";
        display.innerHTML = "0";
        equals.setAttribute("data-result", resultNum);
    };

    /*eventos de clique*/

    //números
    for (var i=0, l = nums.length; i < l; i++){
        nums[i].onclick = setNum;
    }

    //operadores
    for (var i=0, l = ops.length; i < l; i++){
        ops[i].onclick = moveNum;
    }

    //igual
    equals.onclick = displayNum;

    //clear
    el("#clear").onclick = clearAll;

}());