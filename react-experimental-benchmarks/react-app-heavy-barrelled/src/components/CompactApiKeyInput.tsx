import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0236 } from '../barrel-components';

export interface CompactApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactApiKeyInput({ label = 'CompactApiKeyInput', onValueChange }: CompactApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0236 />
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
