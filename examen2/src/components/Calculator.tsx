import { useState } from "react";

export const Calculator = () => {
    const [displayValue, setDisplayValue] = useState<string>("0");
    const [previousValue, setPreviousValue] = useState<number | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForNewValue, setwaitingForNewValue] = useState<boolean>(false);

    const handleDigit = (digit: string) => {
        if (waitingForNewValue) {
            setDisplayValue(digit);
            setwaitingForNewValue(false);
        } 
        else 
        {
            setDisplayValue(prev => (prev === "0" ? digit : prev + digit));
        }
    };

    const handleClear = () => {
        setDisplayValue("0");
        setPreviousValue(null);
        setOperator(null);
        setwaitingForNewValue(false);
    };

    const handleDecimal = () => {
        if (waitingForNewValue) 
        {
            setDisplayValue("0.");
            setwaitingForNewValue(false);
            return;
        }
        setDisplayValue(prev => (prev.includes(".") ? prev : prev + "."));
    }

    const handleOperator = (O: string) => {
        const inputValue = parseFloat(displayValue);
        if (previousValue === null) {
            setPreviousValue(inputValue);
        } 
        else if (operator) 
        {
            const result = calculate(previousValue, inputValue, operator);
            setPreviousValue(result);
            setDisplayValue(String(result));
        }
        setOperator(O);
        setwaitingForNewValue(true);
    };

     const deshacer = () => {
        setDisplayValue(prev => (prev.length > 1 ? prev.slice(0, -1) : "0"));
    }; 

    const calculate = (prev: number, current: number, op: string) => {
        switch (op) {
            case "+": return prev + current;
            case "-": return prev - current;
            case "*": return prev * current;
            case "/": return current === 0 ? 0 : prev / current;
            default: return current;
        }
    };

    const handleEquals = () => {
        if (operator && previousValue !== null) {
            const current = parseFloat(displayValue);
            const result = calculate(previousValue, current, operator);
            setDisplayValue(String(result));
            setPreviousValue(null);
            setOperator(null);
            setwaitingForNewValue(true);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px' }}>
            <h1 style={{ fontSize: '2em', margin: '10px 0', color: '#06083b' }}>Ferreteria El Tornillo Feliz</h1>
            <label style={{ fontSize: '1.5em', margin: '10px 0', color: '#000004' }}>Calculadora</label>
            <p style={{ fontSize: '2em',
                        margin: '7px 0',  
                        }}
                    >{displayValue}</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 80px)', gap: 7 }}>
                {["7","8","9"].map(d => (
                    <button style={{ fontSize: '1em', padding: '2px' }}
                     key={d} onClick={() => handleDigit(d)}>{d}</button>
                ))}
                <button style={{ fontSize: '1em', padding: '2px',  }}   onClick={() => handleOperator("/")}>÷</button>

                {["4","5","6"].map(d => (
                    <button style={{ fontSize: '1em', padding: '2px' }} key={d} onClick={() => handleDigit(d)}>{d}</button>
                ))}
                <button style={{ fontSize: '1em', padding: '2px' }} onClick={() => handleOperator("*")}>×</button>

                {["1","2","3"].map(d => (
                    <button style={{ fontSize: '1em', padding: '2px' }} key={d} onClick={() => handleDigit(d)}>{d}</button>
                ))}
                <button style={{ fontSize: '1em', padding: '2px' }} onClick={() => handleOperator("-")}>-</button>

                <button style={{ fontSize: '1em', padding: '2px' }} onClick={() => handleDigit("0")}>0</button>
                <button style={{ fontSize: '1em', padding: '2px' }} onClick={handleDecimal}>.</button>
                <button style={{ fontSize: '1em', padding: '2px' }} onClick={handleEquals}>=</button>
                <button style={{ fontSize: '1em', padding: '2px' }} onClick={() => handleOperator("+")}>+</button>

                <button style={{ fontSize: '1em', padding: '2px' }} onClick={handleClear}>C</button>
                <button style={{ fontSize: '1em', padding: '2px' }} onClick={deshacer}>Deshacer</button>
            </div>
        </div>
    );

}





