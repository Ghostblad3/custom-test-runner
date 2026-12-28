import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0884 } from '../barrel-components';

export interface FloatingUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingUrlInput({ label = 'FloatingUrlInput', onValueChange }: FloatingUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0884 />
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
