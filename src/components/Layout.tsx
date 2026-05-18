type ButtonProps = {
    firstNumber : string;
    secondNumber : string;
    setFirstNumber : (firstNumber : string) => void;
    setSecondNumber : (secondNumber : string) => void;
    addition: () => void;
    subtract: () => void;
    multiply: () => void;
    divide: () => void;
    result: string;
}

const Layout = ({
                    firstNumber,
                    secondNumber,
                    setFirstNumber,
                    setSecondNumber,
                    addition,
                    subtract,
                    multiply,
                    divide,
                    result } : ButtonProps) => {

    return (

        <div className="min-h-screen bg-gray-300 flex items-center justify-center">


            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg">

                <h1 className="text-3xl font-bold text-center mb-6">
                    Calculator
                </h1>


                <div className="flex flex-col gap-3 mb-6">
                    <input
                        type="number"
                        value={firstNumber}
                        placeholder="1st number"
                        className="w-full h-16 border border-gray-300 rounded-xl p-4 text-right text-2xl outline-none shadow-inner bg-gray-50 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        onChange={(e) => setFirstNumber(e.target.value)}
                    />

                    <input
                        type="number"
                        placeholder="2nd number"
                        value={secondNumber}
                        className="w-full h-16 border border-gray-300 rounded-xl p-4 text-right text-2xl outline-none shadow-inner bg-gray-50 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        onChange={(e) => setSecondNumber(e.target.value)}
                    />

                    <div className="w-full h-16 border border-gray-300 rounded-xl p-4 text-right text-2xl shadow-inner bg-gray-50 flex items-center justify-end font-bold">
                        Result: {result}
                    </div>
                </div>


                <div className="grid grid-cols-2 gap-4">

                    <button className="bg-gray-700 text-white py-4 rounded-xl text-xl font-bold hover:bg-gray-800 transition-colors" onClick={addition}>
                        +
                    </button>

                    <button className="bg-gray-700 text-white py-4 rounded-xl text-xl font-bold hover:bg-gray-800 transition-colors" onClick={subtract}>
                        -
                    </button>

                    <button className="bg-gray-700 text-white py-4 rounded-xl text-xl font-bold hover:bg-gray-800 transition-colors" onClick={multiply}>
                        ×
                    </button>

                    <button className="bg-gray-700 text-white py-4 rounded-xl text-xl font-bold hover:bg-gray-800 transition-colors" onClick={divide}>
                        ÷
                    </button>

                </div>

            </div>

        </div>
    );
}
export default Layout;