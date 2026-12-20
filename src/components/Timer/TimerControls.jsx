
export const TimerControls = ({isRunning, onToggle, onBack, onForward, onReset}) => {
    return (
        <div className="timer__controls">
            <button onClick={onToggle}>{isRunning ? <>Стоп</> : <>Старт</> }</button>
            <div className="timer__controls-back-forward">
                <button onClick={onBack}>-5 сек</button>
                <button onClick={onForward}>+5 сек</button>
            </div>
            <button onClick={onReset}>Сброс</button>
        </div>
    );
}