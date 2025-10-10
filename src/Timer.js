import { useCallback, useEffect, useRef, useState } from 'react';
import Dropdown from './Dropdown.js';
import Shortcut from './Shortcut.js';
import formatTime from './utils/formatTime.js';
import audio from './media/SpyratesAlert.wav';
import './styles/Timer.css';
import './styles/fonts.css';
import './styles/Shortcut.css';


const INITIAL_TIME = 5400;
const DEFAULT_DELAY = 980;

export default function Timer() {
    const [currentTimer, setCurrentTimer] = useState(INITIAL_TIME);

    const delayRef = useRef(DEFAULT_DELAY);
    const isPaused = useRef(true);
    const startTime = useRef(null); 
    const ticks = useRef(0);
    const timeoutId = useRef(null);
    const initialTime = useRef(INITIAL_TIME);
    const elapsedTime = useRef(0);
    const shortcutKey = useRef('i');

    const scheduleNextTick = useCallback(() => {
        const now = performance.now();
        elapsedTime.current = now - startTime.current;
        delayRef.current = 1000 * (ticks.current + 1) - elapsedTime.current;

        timeoutId.current = setTimeout(() => {
            if( currentTimer > 0 ) {
                setCurrentTimer( c => c - 1);
            }
        }, delayRef.current);
    }, [currentTimer]);
    
    const handleStartPause = useCallback(() => {
        if( currentTimer === 0 ) {
            alert("Add time or click reset button.");
        }else if (isPaused.current) {
            startTime.current = performance.now();
            isPaused.current = false;
            scheduleNextTick();
        } else {
            clearTimeout(timeoutId.current);
            isPaused.current = true;
            ticks.current = 0;
            delayRef.current = DEFAULT_DELAY;
        }
    }, [currentTimer, scheduleNextTick]);
    
    const handleKeyPress = useCallback((event) => {
        event.preventDefault();
        if( event.key === shortcutKey.current ) {
            handleStartPause();
        }
    }, [handleStartPause]);

    const handleReset = () => {
        clearTimeout(timeoutId.current);
        delayRef.current = DEFAULT_DELAY;
        initialTime.current = INITIAL_TIME;
        isPaused.current = true;
        startTime.current = null;
        ticks.current = 0;
        timeoutId.current = null;
        setCurrentTimer(initialTime.current);
    };

    const handleTimeEdit = (event) => {
        const value = parseInt(event.target.value, 10);
        let newTime;

        if (value > 3599) {
            newTime = (currentTimer % 3600) + (value === 3601 ? 0 : value);
        } else if (value > 59) {
            const hours = Math.floor(currentTimer / 3600) * 3600;
            const seconds = currentTimer % 60;
            newTime = hours + (value === 61 ? 0 : value) + seconds;
        } else {
            newTime = currentTimer - (currentTimer % 60) + value;
        }

        initialTime.current = newTime;
        setCurrentTimer(newTime);
    };

    useEffect(() => {

        window.addEventListener('keydown', handleKeyPress);

        if (currentTimer <= 0 && !isPaused.current) {
            new Audio(audio).play();
            isPaused.current = true;
        } else if (!isPaused.current) {
            ticks.current += 1;
            scheduleNextTick();
        }

        return () => window.removeEventListener('keydown', handleKeyPress);

    }, [currentTimer, handleKeyPress, handleStartPause, scheduleNextTick]);

    return (
        <>
        <div className="Time">{formatTime(currentTimer)}</div>
        <button
            className="Start"
            title="Click to start"
            onClick={handleStartPause}
        />
        <button
            className="Reset"
            title="Click to reset"
            onClick={handleReset}
        />
        <Shortcut shortcutRef={shortcutKey} />
        <Dropdown
            label={"Hours"}
            count={100}
            threshold={3600}
            handleEdit={handleTimeEdit}
        />
        <Dropdown
            label={"Minutes"}
            count={60}
            threshold={60}
            handleEdit={handleTimeEdit}
        />
        <Dropdown
            label={"Seconds"}
            count={60}
            threshold={1}
            handleEdit={handleTimeEdit}
        />
        </>
    );
}
