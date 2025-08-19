import React,{useState} from 'react'
import './Calculator.css'

const Calculator = () => {
const [result, setresult] = useState('')
    
  const appendNumber =(num)=>{
    setresult((prev)=> prev+num);
  };

   const appendOperator =(op)=>{
    setresult((prev)=> prev+op);
  };

  const clearResult =()=>{
    setresult('');
  };

  const backspace =()=>{
    setresult((prev)=> prev.slice(0, -1));
  };
  const calculateResult =()=>{
    try{
      setresult(eval(result).toString());

    }catch (err){
      setresult('Error');
    }
  };


  
  return (
     <div className="calculator">
      <h1>Calculator</h1>
      <input type="text" id="result" value={result} disabled />
      <div className="buttons">
        <button onClick={clearResult} className="clear">C</button>
        <button onClick={backspace} className="operators">⌫</button>
        <button onClick={() => appendOperator('%')} className="operators">%</button>
        <button onClick={() => appendOperator('/')} className="operators">÷</button>
        <button onClick={() => appendNumber(7)}>7</button>
        <button onClick={() => appendNumber(8)}>8</button>
        <button onClick={() => appendNumber(9)}>9</button>
        <button onClick={() => appendOperator('*')} className="operators">×</button>
        <button onClick={() => appendNumber(4)}>4</button>
        <button onClick={() => appendNumber(5)}>5</button>
        <button onClick={() => appendNumber(6)}>6</button>
        <button onClick={() => appendOperator('-')} className="operators">−</button>
        <button onClick={() => appendNumber(1)}>1</button>
        <button onClick={() => appendNumber(2)}>2</button>
        <button onClick={() => appendNumber(3)}>3</button>
        <button onClick={() => appendOperator('+')} className="operators">+</button>
        <button onClick={() => appendNumber(0)}>0</button>
        <button onClick={() => appendNumber('.')}>.</button>
        <button onClick={calculateResult} className="equal">=</button>
      </div>
    </div>  
  )
}
export default Calculator