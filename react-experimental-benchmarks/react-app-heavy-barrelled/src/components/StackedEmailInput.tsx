import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0298 } from '../barrel-components';

export interface StackedEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedEmailInput({ label = 'StackedEmailInput', onValueChange }: StackedEmailInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0298 />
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
