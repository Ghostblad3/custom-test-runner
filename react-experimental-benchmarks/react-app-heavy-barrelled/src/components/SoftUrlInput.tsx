import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0907 } from '../barrel-components';

export interface SoftUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftUrlInput({ label = 'SoftUrlInput', onValueChange }: SoftUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0907 />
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
