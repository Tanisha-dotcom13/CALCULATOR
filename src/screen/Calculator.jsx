import React from "react";
import { useState } from "react";
import * as math from 'mathjs';

function Calculator(){
    const [data, setData] = useState ("");


   const getValue = (event) => {
       const val = event.target.value;
    console.log(val);

    
   if(val === "AC"){
        setData("");
    }else if(val === "Back"){
        if (data.length === 1 || data === "0") {
            setData("0");  
        } else {
            setData(data.slice(0, -1));  
        }
    }
    else if(val === "√x"){
        try {
            setData(Math.sqrt(parseFloat(data)).toString());
        } catch {
            setData("Error");
        }
    }
    else if(val === "x²"){
        try {
            setData(Math.pow(parseFloat(data),2).toString());
        } catch {
            setData("Error");
        }
    }else if(val === "1/x"){
        try {
            setData((1/parseFloat(data)).toString());
        } catch{
            setData("Error");
        }
    }else{
        setData((prev) => prev + val);
    }
    

}
  
const calCulate = () => {
      try{
          const result=math.evaluate(data);
           setData(result.toString());
      }catch{
           setData("ERROR");
      }
  }

return(
    <div>
         <div id="tag">CALCULATE HERE!</div>

      <div className="container">
        

        <input id="in-bar" value={data} readOnly placeholder=""></input>
         
         <div className="boxes">
         <button className="box" onClick={getValue} value="/">/</button>
         <button className="box" onClick={getValue} value="*">*</button>
         <button className="box" onClick={getValue} value="+">+</button>
         <button className="box" onClick={getValue} value="-">-</button>

         <button className="box" onClick={getValue} value="√x">√x</button>
         <button className="box" onClick={getValue} value="x²">x²</button>
         <button className="box" onClick={getValue} value="1/x">1/x</button>
         <button className="box" onClick={getValue} value="(">(</button>

         <button className="box" onClick={getValue} value="7">7</button>
         <button className="box" onClick={getValue} value="8">8</button>
         <button className="box" onClick={getValue} value="9">9</button>
         <button className="box" onClick={getValue} value=")">)</button>

         <button className="box" onClick={getValue} value="4">4</button>
         <button className="box" onClick={getValue} value="5">5</button>
         <button className="box" onClick={getValue} value="6">6</button>
         <button className="box" onClick={calCulate} value="=">=</button>

         <button className="box" onClick={getValue} value="1">1</button>
         <button className="box" onClick={getValue} value="2">2</button>
         <button className="box" onClick={getValue} value="3">3</button>
         <button className="box" onClick={getValue} value="%">%</button>

         <button className="box" onClick={getValue} value="Back">Back</button>
         <button className="box" onClick={getValue} value="0">0</button>
         <button className="box" onClick={getValue} value=".">.</button>
         <button className="box" onClick={getValue} value="AC">AC</button>


         </div>
      </div>
    </div>

)
}
export default Calculator;