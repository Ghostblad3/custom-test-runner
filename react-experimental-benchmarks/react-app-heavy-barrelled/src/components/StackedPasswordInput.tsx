import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0174 } from '../barrel-components';

export interface StackedPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedPasswordInput({ label = 'StackedPasswordInput', onValueChange }: StackedPasswordInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0174 />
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
