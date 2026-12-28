import { useState } from 'react';
import { TextField } from '@mui/material';

export interface StackedCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedCompanyInput({ label = 'StackedCompanyInput', onValueChange }: StackedCompanyInputProps) {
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
