import { useState } from 'react';
import { TextField } from '@mui/material';

export interface CompactNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactNameInput({ label = 'CompactNameInput', onValueChange }: CompactNameInputProps) {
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
