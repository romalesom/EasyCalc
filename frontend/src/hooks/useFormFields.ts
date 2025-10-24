import { useState } from 'react';
import { formatNumber, sanitizeNumberInput } from '../utils/formatNumber';

export interface FormValues {
  [key: string]: string;
}

export const useFormFields = (initialValues?: FormValues) => {
  const [values, setValues] = useState<FormValues>(initialValues || {});

  const handleChange = (label: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = sanitizeNumberInput(e.target.value);
    setValues((prev) => ({ ...prev, [label]: val }));
  };

  const handleBlur = (label: string) => () => {
    const val = values[label] || '';
    if (val && /^[0-9]+(,[0-9]*)?$/.test(val)) {
      setValues((prev) => ({ ...prev, [label]: formatNumber(val) }));
    }
  };

  return { values, setValues, handleChange, handleBlur };
};
