import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0999 } from '../barrel-components';

export interface FloatingNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingNameInput({ label = 'FloatingNameInput', onValueChange }: FloatingNameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0999 />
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
