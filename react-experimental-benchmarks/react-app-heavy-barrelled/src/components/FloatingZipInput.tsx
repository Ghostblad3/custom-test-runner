import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0179 } from '../barrel-components';

export interface FloatingZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingZipInput({ label = 'FloatingZipInput', onValueChange }: FloatingZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0179 />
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
