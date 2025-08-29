import './Display.css'

const Display = ({ value }) => {
  const formatValue = (val) => {
    if (val.length > 9) {
      return parseFloat(val).toExponential(3)
    }
    return val
  }

  return (
    <div className="display">
      <div className="display-value">
        {formatValue(value)}
      </div>
    </div>
  )
}

export default Display