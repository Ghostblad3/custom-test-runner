import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0308 } from '../barrel-components';

export interface PrimaryEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryEmailInput({ label = 'PrimaryEmailInput', onValueChange }: PrimaryEmailInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0308 />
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
