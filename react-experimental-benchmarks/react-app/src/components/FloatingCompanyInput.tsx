import { useState } from 'react';
import { TextField } from '@mui/material';

export interface FloatingCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingCompanyInput({ label = 'FloatingCompanyInput', onValueChange }: FloatingCompanyInputProps) {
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
