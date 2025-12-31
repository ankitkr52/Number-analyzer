let numbers = [];
function addNumber(){
    const input = document.getElementById("numberInput")
    const value = parseFloat(input.value);
    if (!isNaN(value)) {
        numbers.push(value);
          updateNumbersDisplay();
        input.value ='';
        input.focus();
    }
    else {
        alert("please enter a valid number");
    }
}
function updateNumbersDisplay(){
    const numbersList = document.getElementById("numbersList")
    if (numbers.length === 0) {
        numbersList.textContent = 'No number added'
    }
    else {
        numbersList.innerHTML = '';
        numbers.forEach(num=>{
        const span = document.createElement('span');
        span.className = 'number-tag';
        span.textContent = num;
        numbersList.appendChild(span);
        });
    }
}
function showResult(){
    if (numbers.length===0){
        alert("please add some letumbers first");
        return;
    }
    
      
        const total=numbers.length;
        const max=Math.max(...numbers);
        const min=Math.min(...numbers);
        const sum=numbers.reduce((acc,num)=>acc+num,0);
        const avg=sum/total;
        let evencount=0;
        let oddcount=0;
        numbers.forEach(num=>{
            if(num%2===0){
                evencount++;
            } else {
                oddcount++;
            }
        });
    document.getElementById("totalCount").textContent=total;
    document.getElementById("maxNumber").textContent=max;
    document.getElementById("minNumber").textContent=min;
    document.getElementById("evenNumber").textContent=evencount;
    document.getElementById("oddNumber").textContent=oddcount;
    document.getElementById("avgNumber").textContent=avg.toFixed(2)
    document.getElementById("sumNumber").textContent=sum;
    document.getElementById("resultsSection").classList.remove("hidden");
}
function clearAll(){
    numbers=[];
    updateNumbersDisplay();
   document.getElementById("resultsSection").classList.add("hidden");
  document.getElementById("numberInput").focus();
}
function removelastnumber(){
    if(numbers.length===0){
        alert("No numbers to remove")
        return;
    }
    numbers.pop();
    updateNumbersDisplay();
    if(numbers.length===0){
        document.getElementById("resultsSection").classList.add("hidden");
    }
}
   document.getElementById('numberInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addNumber();
            }
        });
        
         window.onload = function() {
            document.getElementById('numberInput').focus();
        };

