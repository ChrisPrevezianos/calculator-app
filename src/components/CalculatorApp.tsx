import {useState} from "react";
import Layout from "./Layout.tsx";

const CalculatorApp = () => {
    const [firstNumber, setFirstNumber] = useState("");
    const [secondNumber, setSecondNumber] = useState("");
    const [result, setResult] = useState("");

    const addition = () => {
        setResult(String(Number(firstNumber) + Number(secondNumber)));
    }
    const subtract = () => {
        setResult(String(Number(firstNumber) - Number(secondNumber)));
    }

    const multiply = () => {
        setResult(String(Number(firstNumber) * Number(secondNumber)));
    }

    const divide = () => {

        if(Number(secondNumber) === 0) {
            setResult("Cannot divide by zero");
            return;
        }

        setResult(String(Number(firstNumber) / Number(secondNumber)));
    }

    return (
        <>
            <Layout firstNumber={firstNumber} secondNumber={secondNumber} setFirstNumber={setFirstNumber}
                    setSecondNumber={setSecondNumber} addition={addition} subtract={subtract}
                    multiply={multiply} divide={divide} result={result} />
        </>
    )
}
export default CalculatorApp;