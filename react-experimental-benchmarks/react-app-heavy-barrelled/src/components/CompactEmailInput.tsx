import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0193 } from '../barrel-components';

export interface CompactEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactEmailInput({ label = 'CompactEmailInput', onValueChange }: CompactEmailInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0193 />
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
