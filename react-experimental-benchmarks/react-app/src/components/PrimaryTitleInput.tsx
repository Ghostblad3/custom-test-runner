import { useState } from 'react';
import { TextField } from '@mui/material';

export interface PrimaryTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryTitleInput({ label = 'PrimaryTitleInput', onValueChange }: PrimaryTitleInputProps) {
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
