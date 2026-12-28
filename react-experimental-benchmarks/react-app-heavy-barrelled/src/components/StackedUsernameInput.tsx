import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0370 } from '../barrel-components';

export interface StackedUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedUsernameInput({ label = 'StackedUsernameInput', onValueChange }: StackedUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0370 />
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
