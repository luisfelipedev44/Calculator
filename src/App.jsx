import { useContext } from 'react'
import { CalculatorProvider, CalculatorContext } from './CalculatorContext' 

import './App.css'

const textVariants = {
  default: 'text-base',
  muted: 'text-base text-[var(--text-secondary)]',
  heading: 'text-lg',
  blast: 'text-4xl'
}

function Text({ as = 'span', variant = 'default', className = '', children, ...props }) {
  const Tag = as
  return (
    <Tag className={`${textVariants[variant]} ${className}`} {...props}>
      {children}
    </Tag>
  )
}

function Button({ variant = 'default', className = '', expanded = false, children, ...props }) {
  return (
    <button
      className={`
        custom-button
        ${expanded ? 'expanded' : ''}
        ${variant === 'primary' ? 'button-primary' : ''}
        ${className}
      `}
      {...props}
    >
      <Text variant="heading">{children}</Text>
    </button>
  )
}

function Card({ children, className = '', ...props }) {
  return (
    <div className={`card ${className}`} {...props}>
      {children}
    </div>
  )
}

const buttons = [
  [{ input: "CE" }, { input: "C" }, { input: "%" }, { input: "÷", variant: "primary" }],
  [{ input: "7" }, { input: "8" }, { input: "9" }, { input: "×", variant: "primary" }],
  [{ input: "4" }, { input: "5" }, { input: "6" }, { input: "-", variant: "primary" }],
  [{ input: "1" }, { input: "2" }, { input: "3" }, { input: "+", variant: "primary" }],
  [{ input: "0", expanded: true }, { input: "," }, { input: "=", variant: "primary" }]
]

function Calculator() {
  const { operations, result, handleInputClick } = useContext(CalculatorContext)

  const isResultShown = result !== ''

  return (
    <Card className="calculator-card">
      <div className="calculator-display">
        <div className={`display-operation ${isResultShown ? 'muted' : ''}`}>
          {operations}
        </div>
        <div className="result-container">
          <span className={`equal-sign ${isResultShown ? 'muted' : ''}`}>=</span>
          <Text variant="blast" className="display-result">{result}</Text>
        </div>
      </div>

      <div className="keyboard">
        {buttons.map((row, i) => (
          <div key={i} className="keyboard-row">
            {row.map(({ input, variant, expanded }, j) => (
              <Button 
                key={j} 
                variant={variant} 
                expanded={expanded}
                className={expanded ? "expanded" : ""}
                onClick={() => handleInputClick(input)}
              >
                {input}
              </Button>
            ))}
          </div>
        ))}
      </div>
    </Card>
  )
}

function OperationHistory() {
  const { history } = useContext(CalculatorContext)

  return (
    <Card className="history-card">
      <Text as="h1" variant="heading" className="history-title">
        Histórico de Operações
      </Text>
      <div className="history-list">
        {history.length === 0 ? (
          <div className="history-item">Nenhuma operação realizada ainda.</div>
        ) : (
          history.map((item, index) => (
            <div key={index} className="history-item">
              {item}
            </div>
          ))
        )}
      </div>
    </Card>
  )
}

function App() {
  return (
    <CalculatorProvider>
      <main className="main-container">
        <Calculator />
        <OperationHistory />
      </main>
    </CalculatorProvider>
  )
}

export default App