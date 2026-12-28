import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0833 } from '../barrel-components';

export interface FloatingApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingApiKeyInput({ label = 'FloatingApiKeyInput', onValueChange }: FloatingApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0833 />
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
