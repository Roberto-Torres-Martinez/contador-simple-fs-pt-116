import { useState, useEffect } from "react";
import SecondsCounter from "./components/SecondsCounter";

function App() {
  const [seconds, setSeconds] = useState(0);         
  const [running, setRunning] = useState(true);      
  const [countdown, setCountdown] = useState(false); 
  const [alertTime, setAlertTime] = useState("");    

  useEffect(() => {
    const timer = setInterval(() => {
      if (!running) return;
      setSeconds((count) => {
        if (countdown) {
          return count > 0 ? count - 1 : 0;
        } else {
          return count + 1;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running, countdown]);

  useEffect(() => {
    if (alertTime !== "" && seconds === Number(alertTime)) {
      alert(`¡Llegaste a ${alertTime} segundos!`);
    }
  }, [seconds, alertTime]);

  const stopCounter = () => setRunning(false);
  const resumeCounter = () => setRunning(true);
  const resetCounter = (startValue = 0) => setSeconds(startValue);
  const startCountdown = (startValue) => {
    setCountdown(true);
    setSeconds(startValue);
    setRunning(true);
  };
  const startNormal = () => {
    setSeconds(0);
    setRunning(true);
  };

  return (
    <div className="text-center">
      <SecondsCounter seconds={seconds} />

      <div className="mt-3">
        <button className="btn btn-danger me-2" onClick={stopCounter}>
          Parar
        </button>
        <button className="btn btn-success me-2" onClick={resumeCounter}>
          Reanudar
        </button>
        <button className="btn btn-warning me-2" onClick={() => resetCounter(countdown ? 10 : 0)}>
          Reiniciar
        </button>
        <button className="btn btn-primary me-2" onClick={() => startCountdown(10)}>
          Cuenta Regresiva (10s)
        </button>
        <button className="btn btn-secondary me-2" onClick={startNormal}>
          Contador Normal
        </button>
      </div>

      <div className="mt-3">
        <input
          type="number"
          className="form-control w-50 mx-auto"
          placeholder="Tiempo de alerta (ej: 10)"
          onChange={(e) => setAlertTime(e.target.value)}
        />
      </div>
    </div>
  );
}

export default App;
