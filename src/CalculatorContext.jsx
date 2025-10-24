/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from 'react';

export const CalculatorContext = createContext();

export function CalculatorProvider({ children }) {
  const [operations, setOperations] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState([]);
  const historyStorageKey = 'history';

  useEffect(() => {
    const storedHistory = localStorage.getItem(historyStorageKey);
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  function updateHistory(operation, parsedResult) {
    setHistory(prev => {
      const updatedHistory = [
        ...prev,
        `${operation}=${parsedResult}`
      ];
      localStorage.setItem(
        historyStorageKey,
        JSON.stringify(updatedHistory)
      );
      return updatedHistory;
    });
  }

  function handleInputClick(input) {
    if (input === 'CE') {
      setOperations('');
      setResult('');
    } else if (input === 'C') {
      setOperations(prev => prev.slice(0, -1));
    } else if (input === '=') {
      try {
        const sanitized = operations
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/,/g, '.');
        const evalResult = eval(sanitized);
        const formattedResult = evalResult.toString();
        
        setResult(formattedResult);
        updateHistory(operations, formattedResult);
        
      } catch {
        setResult('Erro');
      }
    } else {
      setOperations(prev => `${prev}${input}`);
      setResult('');
    }
  }

  return (
    <CalculatorContext.Provider value={{ 
      operations, 
      result, 
      history, 
      handleInputClick 
    }}>
      {children}
    </CalculatorContext.Provider>
  );
}