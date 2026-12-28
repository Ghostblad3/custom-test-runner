import { useState } from 'react';
import { TextField } from '@mui/material';

export interface BorderedAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedAliasInput({ label = 'BorderedAliasInput', onValueChange }: BorderedAliasInputProps) {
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
