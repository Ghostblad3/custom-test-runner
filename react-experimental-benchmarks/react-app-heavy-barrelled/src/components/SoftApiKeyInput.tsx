import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0756 } from '../barrel-components';

export interface SoftApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftApiKeyInput({ label = 'SoftApiKeyInput', onValueChange }: SoftApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0756 />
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
