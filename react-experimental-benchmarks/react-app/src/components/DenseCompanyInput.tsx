import { useState } from 'react';
import { TextField } from '@mui/material';

export interface DenseCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseCompanyInput({ label = 'DenseCompanyInput', onValueChange }: DenseCompanyInputProps) {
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
