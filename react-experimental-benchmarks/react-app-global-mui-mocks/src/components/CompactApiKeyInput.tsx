import { useState } from 'react';
import { TextField } from '@mui/material';

export interface CompactApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactApiKeyInput({ label = 'CompactApiKeyInput', onValueChange }: CompactApiKeyInputProps) {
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
