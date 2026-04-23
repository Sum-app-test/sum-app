import { useState } from 'react';

const Calculator = ({ onReturn }) => {
  const [expression, setExpression] = useState('');

  const inputDigit = (digit) => {
    setExpression(expression + digit);
  };

  const addOperator = (op) => {

    if (expression === '' && op !== '-') return;
    const lastChar = expression.slice(-1);
    if (['+', '-', '*', '/'].includes(lastChar)) {
      setExpression(expression.slice(0, -1) + op);
    } else {
      setExpression(expression + op);
    }
  };

  const calculateResult = () => {
    try {

      const result = new Function(`return ${expression}`)();
      setExpression(String(result));
    } catch (error) {
      setExpression('Error');
    }
  };

  const clear = () => {
    setExpression('');
  };

  const deleteDigit = () => {
    setExpression(expression.slice(0, -1));
  };

  return (
    <div className="calculator-wrapper">
      <h2>Calculator</h2>
      <div className="calc-display">
        {expression || '0'}
      </div>

      <table style={{ width: '100%' }}>
        <tbody>
          <tr>
            <td colSpan={2}><button onClick={clear}>RESET</button></td>
            <td colSpan={2}><button onClick={deleteDigit}>DEL</button></td>
          </tr>
          <tr>
            <td><button onClick={() => inputDigit('7')}>7</button></td>
            <td><button onClick={() => inputDigit('8')}>8</button></td>
            <td><button onClick={() => inputDigit('9')}>9</button></td>
            <td><button onClick={() => addOperator('/')}>/</button></td>
          </tr>
          <tr>
            <td><button onClick={() => inputDigit('4')}>4</button></td>
            <td><button onClick={() => inputDigit('5')}>5</button></td>
            <td><button onClick={() => inputDigit('6')}>6</button></td>
            <td><button onClick={() => addOperator('*')}>*</button></td>
          </tr>
          <tr>
            <td><button onClick={() => inputDigit('1')}>1</button></td>
            <td><button onClick={() => inputDigit('2')}>2</button></td>
            <td><button onClick={() => inputDigit('3')}>3</button></td>
            <td><button onClick={() => addOperator('-')}>-</button></td>
          </tr>
          <tr>
            <td><button onClick={() => inputDigit('0')}>0</button></td>
            <td><button onClick={() => inputDigit('.')}>.</button></td>
            <td><button onClick={calculateResult}>=</button></td>
            <td><button onClick={() => addOperator('+')}>+</button></td>
          </tr>
        </tbody>
      </table>

      <button className="return-btn" onClick={onReturn}>Return</button>
    </div>
  );
};

export default Calculator;