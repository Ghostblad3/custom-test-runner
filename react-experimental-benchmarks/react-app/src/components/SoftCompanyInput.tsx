import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SoftCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftCompanyInput({ label = 'SoftCompanyInput', onValueChange }: SoftCompanyInputProps) {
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
