
const fillZeros = (num, length=2) => {
    const resultSymbols = "0".repeat(length - num.toString().length) + num.toString();
    return resultSymbols;
}

export const TimerDisplay = ({seconds}) => {
    return (
    <span className="timer__time">
        Прошло: {fillZeros(Math.floor(seconds/60))}:{fillZeros(seconds%60)}
    </span>
    );
}