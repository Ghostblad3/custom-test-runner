import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0506 } from '../barrel-components';

export interface LargeNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeNameInput({ label = 'LargeNameInput', onValueChange }: LargeNameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0506 />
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
