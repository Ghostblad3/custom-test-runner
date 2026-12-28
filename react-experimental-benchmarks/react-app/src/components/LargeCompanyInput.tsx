import { useState } from 'react';
import { TextField } from '@mui/material';

export interface LargeCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeCompanyInput({ label = 'LargeCompanyInput', onValueChange }: LargeCompanyInputProps) {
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
