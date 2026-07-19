import { useState } from "react";
import "./App.css";
function App(){
  const[input,setInput]=useState("")
  const[isOpen,setisOpen]=useState(false);
  const[theme,setTheme]=useState("light");
  const[buttonColor,setButtonColor]=useState("black");
  
console.log("123".slice(0,-1));

function handleoperator(operator){
  const lastChar=input.slice(-1);
  if(lastChar==="+"||
  lastChar==="-"||
  lastChar==="*"||
  lastChar==="/"||
  lastChar==="%" ){
    
}
  else{
    setInput(input+operator);
  }
}
return(<div className="App">
{!isOpen && (<div className={`calculator ${theme}`}><button onClick={()=>setisOpen(!isOpen)} className="gear">⚙️ </button>

<h1>CALCULATOR</h1>
<input type="text" value={input} />
<div className="buttons">
<button onClick={()=> setInput("")} className="clear"  style={{backgroundColor: buttonColor}}>C</button>
<button onClick={()=>handleoperator("/")}  className="op"  style={{backgroundColor: buttonColor}}>/</button>
<button onClick={()=> handleoperator("*")}  className="op"  style={{backgroundColor: buttonColor}}>*</button>
<button onClick={()=>handleoperator("-")}  className="op"  style={{backgroundColor: buttonColor}}>-</button>
<button onClick={()=>setInput(input+"7")}  className="num"  style={{backgroundColor: buttonColor}}>7</button>
<button onClick={()=> setInput(input+"8")}  className="num"  style={{backgroundColor: buttonColor}}>8</button>
<button onClick={()=>setInput(input+"9")}  className="num"  style={{backgroundColor: buttonColor}}>9</button>
<button onClick={()=> handleoperator("+")}  className="op"  style={{backgroundColor: buttonColor}}>+</button>
<button onClick={()=> setInput(input+"4")}  className="num" style={{backgroundColor: buttonColor}}>4</button>
<button onClick={()=>setInput(input+"5")}  className="num" style={{backgroundColor: buttonColor}}>5</button>
<button onClick={()=> setInput(input+"6")}  className="num" style={{backgroundColor: buttonColor}}>6</button>
<button onClick={()=> setInput(eval(input))} className="eq" style={{backgroundColor: buttonColor}}>=</button>
<button onClick={()=> setInput(input+"1")} className="num" style={{backgroundColor: buttonColor}}>1</button>
<button onClick={()=>setInput(input+"2")}  className="num" style={{backgroundColor: buttonColor}}>2</button>
<button onClick={()=>setInput(input+"3")}  className="num" style={{backgroundColor: buttonColor}}>3</button>
<button onClick={()=> handleoperator("%")}  className="modulus" style={{backgroundColor: buttonColor}}>%</button>
<button onClick={()=> setInput(input+"00")}  className="num" style={{backgroundColor: buttonColor}}>00</button>
<button onClick={()=> setInput(input+"0")}  className="num"  style={{backgroundColor: buttonColor}}>0</button>
<button onClick={()=> setInput(input+".")}  className="point" style={{backgroundColor: buttonColor}}>.</button>
<button onClick={()=> setInput(input.slice(0,-1))}  className="del" style={{backgroundColor: buttonColor}}>⌫</button>
<button onClick={()=> setInput(input+"(")}  className="point" style={{backgroundColor: buttonColor}}>(</button>
<button onClick={()=> setInput(input+")")}  className="point" style={{backgroundColor: buttonColor}}>)</button>
</div>
</div>)}
{
  isOpen && (
<div className="settings"><h3>Settings</h3>
<h2>Themes</h2>
<input type="color"  onChange={(e)=>{setButtonColor(e.target.value);}}/>

<button onClick={()=>setTheme("light")} className="thebut">light</button>
<button onClick={()=>setTheme("dark")} className="thebut">dark</button>
<button onClick={()=>setTheme("ocean")} className="thebut">ocean</button>
<button onClick={()=>setisOpen(false)} className="thebut"> <b>←back</b>
</button>

</div> )}

</div>)
}
export default App