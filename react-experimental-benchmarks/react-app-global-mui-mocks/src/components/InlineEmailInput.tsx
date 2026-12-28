import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineEmailInput({ label = 'InlineEmailInput', onValueChange }: InlineEmailInputProps) {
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
