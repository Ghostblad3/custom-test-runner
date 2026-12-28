import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleCompanyInput({ label = 'SubtleCompanyInput', onValueChange }: SubtleCompanyInputProps) {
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
