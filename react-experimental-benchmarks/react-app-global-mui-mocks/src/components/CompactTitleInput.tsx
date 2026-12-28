import { useState } from 'react';
import { TextField } from '@mui/material';

export interface CompactTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactTitleInput({ label = 'CompactTitleInput', onValueChange }: CompactTitleInputProps) {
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
