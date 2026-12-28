import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleApiKeyInput({ label = 'SubtleApiKeyInput', onValueChange }: SubtleApiKeyInputProps) {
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
