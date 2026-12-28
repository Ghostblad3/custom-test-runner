import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineApiKeyInput({ label = 'InlineApiKeyInput', onValueChange }: InlineApiKeyInputProps) {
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
