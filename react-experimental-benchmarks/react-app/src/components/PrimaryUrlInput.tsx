import { useState } from 'react';
import { TextField } from '@mui/material';

export interface PrimaryUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryUrlInput({ label = 'PrimaryUrlInput', onValueChange }: PrimaryUrlInputProps) {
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
