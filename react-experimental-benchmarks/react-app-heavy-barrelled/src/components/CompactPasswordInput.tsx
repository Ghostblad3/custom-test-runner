import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0804 } from '../barrel-components';

export interface CompactPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactPasswordInput({ label = 'CompactPasswordInput', onValueChange }: CompactPasswordInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0804 />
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
