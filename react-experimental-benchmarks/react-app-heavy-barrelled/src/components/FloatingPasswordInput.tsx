import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0627 } from '../barrel-components';

export interface FloatingPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingPasswordInput({ label = 'FloatingPasswordInput', onValueChange }: FloatingPasswordInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0627 />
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
