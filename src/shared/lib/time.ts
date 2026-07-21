import { useCallback, useEffect, useState } from 'react';

/**
 * Таймер
 */
export const useTimer = () => {
  const [time, setTime] = useState(60);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    setTime(60);
  }, [resetKey]);

  useEffect(() => {
    if (time !== 0) {
      const timeout = setTimeout(() => {
        setTime(prev => prev - 1);
      }, 1000);

      return () => {
        clearTimeout(timeout);
      };
    }
  }, [time]);

  const reset = useCallback(() => {
    setResetKey(prev => prev + 1);
  }, []);

  return { timeLeft: time, isDone: time === 0, reset };
};
