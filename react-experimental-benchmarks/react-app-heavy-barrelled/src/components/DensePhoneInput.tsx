import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0749 } from '../barrel-components';

export interface DensePhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DensePhoneInput({ label = 'DensePhoneInput', onValueChange }: DensePhoneInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0749 />
      {(
    <TextField
      label={label}
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onValueChange?.(e.target.value);
      }}
    />
  )}
    </>
  );
}
