import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineNameInput({ label = 'InlineNameInput', onValueChange }: InlineNameInputProps) {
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
