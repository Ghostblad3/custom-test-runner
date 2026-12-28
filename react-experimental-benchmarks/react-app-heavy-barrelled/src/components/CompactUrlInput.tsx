import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0931 } from '../barrel-components';

export interface CompactUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactUrlInput({ label = 'CompactUrlInput', onValueChange }: CompactUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0931 />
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
