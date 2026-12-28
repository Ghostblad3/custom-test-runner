import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0182 } from '../barrel-components';

export interface LargeEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeEmailInput({ label = 'LargeEmailInput', onValueChange }: LargeEmailInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0182 />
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
