import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0158 } from '../barrel-components';

export interface SubtleZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleZipInput({ label = 'SubtleZipInput', onValueChange }: SubtleZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0158 />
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
