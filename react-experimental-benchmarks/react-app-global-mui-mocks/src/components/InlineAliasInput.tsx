import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineAliasInput({ label = 'InlineAliasInput', onValueChange }: InlineAliasInputProps) {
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
