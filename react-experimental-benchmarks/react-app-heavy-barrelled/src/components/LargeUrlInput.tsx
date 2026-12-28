import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0019 } from '../barrel-components';

export interface LargeUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeUrlInput({ label = 'LargeUrlInput', onValueChange }: LargeUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0019 />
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
