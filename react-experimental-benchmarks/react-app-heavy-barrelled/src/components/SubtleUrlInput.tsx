import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0707 } from '../barrel-components';

export interface SubtleUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleUrlInput({ label = 'SubtleUrlInput', onValueChange }: SubtleUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0707 />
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
