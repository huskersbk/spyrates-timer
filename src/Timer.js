import { useEffect, useRef, useState } from 'react';
import audio from './SpyratesAlert.wav';
import './Timer.css';
import './fonts.css';

function Timer() {
  const [timeInSeconds, setTimeInSeconds] = useState(5400);
  const [isActive, setIsActive] = useState(false);
  const [isTimedOut, setIsTimedOut] = useState(false);
  //const [fontFamily, setFontFamily] = useState('Arial');
  const intervalRef = useRef(null);
  const hourArray = [...Array(100).keys()].map(array => array);
  const timeArray = [...Array(60).keys()].map(array => array);

  useEffect(() => {
    if (isActive && timeInSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setTimeInSeconds((prevTime) => prevTime - 1);
      }, 1000);
    } else if (!isTimedOut && isActive && timeInSeconds === 0) {
      setIsTimedOut(true);
      handleReset();
      const alert = new Audio(audio);
      alert.play();
      setIsTimedOut(false);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, timeInSeconds, isTimedOut]);

  const handleStartPause = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setIsActive(false);
    setTimeInSeconds(5400);
  };

  /* const handleFontChange = (event) => {
    setFontFamily(event.target.value);
  }; */

  const handleTimeEdit = (event) => {
    const value = parseInt(event.target.value, 10);
    const seconds = timeInSeconds;
    if (!isNaN(value) && value >= 0) {
      setIsActive(false);
      if (value > 3599) {
        const hoursRemoved = seconds % 3600;
        setTimeInSeconds(hoursRemoved + (value === 3601 ? 0 : value ));
      } else if (value > 59) {
        const hours = Math.floor(seconds / 3600) * 3600;
        const minutesRemoved = Math.floor(seconds % 60);
        setTimeInSeconds((hours + (value === 61 ? 0 : value) + minutesRemoved));
      } else {
        const secondsRemoved = timeInSeconds - Math.floor(seconds % 60);
        setTimeInSeconds(secondsRemoved + value);
      }
    }
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [hours, minutes, seconds]
      .map((unit) => String(unit).padStart(2, '0'))
      .join(':');
  };
  
  return (
    <>
      <div className="Time">{formatTime(timeInSeconds)}</div>
      <button className="Start" title="Click to start" onClick={handleStartPause}></button>
      <button className="Reset" title="Click to restart" onClick={handleReset}></button>
      <div className="dropdown Hours">
        <button className="dropbutton" title="Select Hours" value="hour"></button>
        <div className="dropdown-content" key="dropHours">
          {hourArray.map((key) => (
            <button
              className="numButton"
              key={key === 0 ? 3601 : String(key * 3600).padStart(2, '0')}
              value={key === 0 ? 3601 : String(key * 3600).padStart(2, '0')}
              onClick={handleTimeEdit}
            >{String(key).padStart(2, '0')}
            </button>
          ))}
        </div>
      </div>
      <div className="dropdown Minutes">
        <button className="dropbutton" title="Select Minutes" value="minute"></button>
        <div className="dropdown-content">
          {timeArray.map((key) => (
            <button
              className="numButton"
              key={key === 0 ? 61 : String(key * 60).padStart(2, '0')}
              value={key === 0 ? 61 : String(key * 60).padStart(2, '0')}
              onClick={handleTimeEdit}
            >{String(key).padStart(2, '0')}
            </button>
          ))}
        </div>
      </div>
      <div className="dropdown Seconds">
        <button className="dropbutton" title="Select Seconds" value="second"></button>
        <div className="dropdown-content">
          {timeArray.map((key) => (
            <button
              className="numButton"
              key={String(key).padStart(2, '0')}
              value={String(key).padStart(2, '0')}
              onClick={handleTimeEdit}
            >{String(key).padStart(2, '0')}
            </button>
          ))}
        </div>
      </div>
      {/* <div className="dropdown">
        <button className="dropbutton"></button>
        <div className="dropdown-content">
          <button className="FontButton">Freeloader</button>
          <div class="vertical-line"></div>
          <button className="FontButton">Rapscallion</button>
          <div class="vertical-line"></div>
          <button className="FontButton">TreasureMap</button>
        </div>
      </div> */}
    </>
  );
}

export default Timer;
