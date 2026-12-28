import { useState } from 'react';
import { TextField } from '@mui/material';

export interface PrimaryCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryCompanyInput({ label = 'PrimaryCompanyInput', onValueChange }: PrimaryCompanyInputProps) {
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
