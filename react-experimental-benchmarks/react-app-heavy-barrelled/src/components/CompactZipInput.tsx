import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0991 } from '../barrel-components';

export interface CompactZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactZipInput({ label = 'CompactZipInput', onValueChange }: CompactZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0991 />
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
