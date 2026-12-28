import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0956 } from '../barrel-components';

export interface StackedUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedUrlInput({ label = 'StackedUrlInput', onValueChange }: StackedUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0956 />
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
