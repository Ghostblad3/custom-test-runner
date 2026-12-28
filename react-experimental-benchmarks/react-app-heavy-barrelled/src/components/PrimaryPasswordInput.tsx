import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0893 } from '../barrel-components';

export interface PrimaryPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryPasswordInput({ label = 'PrimaryPasswordInput', onValueChange }: PrimaryPasswordInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0893 />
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
