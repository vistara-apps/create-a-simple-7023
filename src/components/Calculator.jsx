import { useState } from 'react'
import Display from './Display'
import Button from './Button'
import './Calculator.css'

const Calculator = () => {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)

  const inputNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num))
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForNewValue(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return firstValue / secondValue
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForNewValue(true)
    }
  }

  const toggleSign = () => {
    if (display !== '0') {
      setDisplay(display.charAt(0) === '-' ? display.slice(1) : '-' + display)
    }
  }

  const percentage = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  return (
    <div className="calculator">
      <Display value={display} />
      
      <div className="calculator-keypad">
        <div className="input-row">
          <Button className="function-key" onClick={clear}>
            AC
          </Button>
          <Button className="function-key" onClick={toggleSign}>
            ±
          </Button>
          <Button className="function-key" onClick={percentage}>
            %
          </Button>
          <Button className="operator-key" onClick={() => performOperation('÷')}>
            ÷
          </Button>
        </div>

        <div className="input-row">
          <Button className="number-key" onClick={() => inputNumber(7)}>
            7
          </Button>
          <Button className="number-key" onClick={() => inputNumber(8)}>
            8
          </Button>
          <Button className="number-key" onClick={() => inputNumber(9)}>
            9
          </Button>
          <Button className="operator-key" onClick={() => performOperation('×')}>
            ×
          </Button>
        </div>

        <div className="input-row">
          <Button className="number-key" onClick={() => inputNumber(4)}>
            4
          </Button>
          <Button className="number-key" onClick={() => inputNumber(5)}>
            5
          </Button>
          <Button className="number-key" onClick={() => inputNumber(6)}>
            6
          </Button>
          <Button className="operator-key" onClick={() => performOperation('-')}>
            -
          </Button>
        </div>

        <div className="input-row">
          <Button className="number-key" onClick={() => inputNumber(1)}>
            1
          </Button>
          <Button className="number-key" onClick={() => inputNumber(2)}>
            2
          </Button>
          <Button className="number-key" onClick={() => inputNumber(3)}>
            3
          </Button>
          <Button className="operator-key" onClick={() => performOperation('+')}>
            +
          </Button>
        </div>

        <div className="input-row">
          <Button className="number-key zero-key" onClick={() => inputNumber(0)}>
            0
          </Button>
          <Button className="number-key" onClick={inputDecimal}>
            .
          </Button>
          <Button className="operator-key equals-key" onClick={handleEquals}>
            =
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Calculator