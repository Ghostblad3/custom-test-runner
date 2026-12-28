import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0695 } from '../barrel-components';

export interface PrimaryUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryUrlInput({ label = 'PrimaryUrlInput', onValueChange }: PrimaryUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0695 />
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
