import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0909 } from '../barrel-components';

export interface SoftSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftSlugInput({ label = 'SoftSlugInput', onValueChange }: SoftSlugInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0909 />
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
