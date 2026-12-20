import { useEffect, useState } from "react"
import { TimerControls } from "./TimerControls";
import { TimerDisplay } from "./TimerDisplay";

export const Timer = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [seconds, setSeconds] = useState(0); 
    const [intervalId, setIntervalId] = useState(0);

    useEffect(() => {
        if(isRunning)
        {
            const intervalId = setInterval(() => setSeconds(seconds => seconds + 1), 1000);
            return () => {
                clearInterval(intervalId);
            }
        }
    }, [isRunning]);

    return (
        <>
        <h1>Timer</h1>
        <div className="timer">
            <TimerDisplay seconds={seconds}></TimerDisplay>
            <TimerControls
                isRunning={isRunning}
                onToggle={() => setIsRunning(!isRunning)}
                onForward={() => setSeconds(seconds => seconds + 5)}
                onBack={() => setSeconds(seconds => Math.max(0, seconds - 5))}
                onReset={() => setSeconds(0)}></TimerControls>
        </div>
        </>
    );
}