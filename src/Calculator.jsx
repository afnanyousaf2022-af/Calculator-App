import React, { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [isEquationFinished, setIsEquationFinished] = useState(false);

  // Handles number button presses
  const handleNumber = (num) => {
    if (display === '0' || isEquationFinished) {
      setDisplay(num);
      setIsEquationFinished(false);
    } else {
      setDisplay(display + num);
    }
  };

  // Handles decimal points
  const handleDecimal = () => {
    if (isEquationFinished) {
      setDisplay('0.');
      setIsEquationFinished(false);
      return;
    }
    // Prevent multiple decimals in one number
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  // Sets up the operation (+, -, *, /)
  const handleOperator = (op) => {
    setPrevValue(parseFloat(display));
    setOperation(op);
    setDisplay('0');
  };

  // Calculates the result
  const calculate = () => {
    if (!operation || prevValue === null) return;

    const current = parseFloat(display);
    let result = 0;

    switch (operation) {
      case '+':
        result = prevValue + current;
        break;
      case '-':
        result = prevValue - current;
        break;
      case '*':
        result = prevValue * current;
        break;
      case '/':
        if (current === 0) {
          setDisplay('Error');
          setPrevValue(null);
          setOperation(null);
          setIsEquationFinished(true);
          return;
        }
        result = prevValue / current;
        break;
      default:
        return;
    }

    // Format to handle floating point issues (e.g., 0.1 + 0.2)
    const formattedResult = Number(result.toFixed(8)).toString();
    
    setDisplay(formattedResult);
    setPrevValue(null);
    setOperation(null);
    setIsEquationFinished(true);
  };

  // Resets the calculator state
  const clear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperation(null);
    setIsEquationFinished(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.calculator}>
        {/* Output Screen */}
        <div style={styles.display}>{display}</div>

        {/* Button Grid */}
        <div style={styles.grid}>
          <button onClick={clear} style={{ ...styles.button, ...styles.clearBtn }}>AC</button>
          <button onClick={() => handleOperator('/')} style={{ ...styles.button, ...styles.operatorBtn }}>÷</button>

          <button onClick={() => handleNumber('7')} style={styles.button}>7</button>
          <button onClick={() => handleNumber('8')} style={styles.button}>8</button>
          <button onClick={() => handleNumber('9')} style={styles.button}>9</button>
          <button onClick={() => handleOperator('*')} style={{ ...styles.button, ...styles.operatorBtn }}>×</button>

          <button onClick={() => handleNumber('4')} style={styles.button}>4</button>
          <button onClick={() => handleNumber('5')} style={styles.button}>5</button>
          <button onClick={() => handleNumber('6')} style={styles.button}>6</button>
          <button onClick={() => handleOperator('-')} style={{ ...styles.button, ...styles.operatorBtn }}>-</button>

          <button onClick={() => handleNumber('1')} style={styles.button}>1</button>
          <button onClick={() => handleNumber('2')} style={styles.button}>2</button>
          <button onClick={() => handleNumber('3')} style={styles.button}>3</button>
          <button onClick={() => handleOperator('+')} style={{ ...styles.button, ...styles.operatorBtn }}>+</button>

          <button onClick={() => handleNumber('0')} style={{ ...styles.button, ...styles.zeroBtn }}>0</button>
          <button onClick={handleDecimal} style={styles.button}>.</button>
          <button onClick={calculate} style={{ ...styles.button, ...styles.equalsBtn }}>=</button>
        </div>
      </div>
    </div>
  );
}

// Inline styles for quick setup without external CSS files
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f5f5f7',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  calculator: {
    width: '320px',
    backgroundColor: '#1c1c1e',
    borderRadius: '20px',
    padding: '20px',
    boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.3)'
  },
  display: {
    color: '#ffffff',
    fontSize: '48px',
    textAlign: 'right',
    padding: '20px 10px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '12px'
  },
  button: {
    height: '60px',
    borderRadius: '30px',
    border: 'none',
    fontSize: '24px',
    fontWeight: '500',
    cursor: 'pointer',
    backgroundColor: '#3a3a3c',
    color: '#ffffff',
    transition: 'background-color 0.15s ease'
  },
  clearBtn: {
    gridColumn: 'span 3',
    backgroundColor: '#a5a5a5',
    color: '#000000'
  },
  operatorBtn: {
    backgroundColor: '#ff9f0a',
    color: '#ffffff'
  },
  zeroBtn: {
    gridColumn: 'span 2'
  },
  equalsBtn: {
    backgroundColor: '#ff9f0a',
    color: '#ffffff'
  }
};