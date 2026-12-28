import { useState } from 'react';
import { TextField } from '@mui/material';

export interface DenseApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseApiKeyInput({ label = 'DenseApiKeyInput', onValueChange }: DenseApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <TextField
      label={label}
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onValueChange?.(e.target.value);
      }}
    />
  );
}
