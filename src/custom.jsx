import { useEffect } from 'react';
import { useState } from 'react';

function getSavedUsername(key, initialValue) {
  const savedValue = JSON.parse(localStorage.getItem(key)) || initialValue;
  
  if (savedValue) return savedValue
  
  return initialValue;
}

export default function useLocalStorageState(key, initialValue) {
  const [value, setValue] = useState(() => {
     return getSavedUsername(key, initialValue)
  });

    useEffect(() => {   
    localStorage.setItem(key, JSON.stringify(value));
  }, [value]);

  return [value, setValue]
}