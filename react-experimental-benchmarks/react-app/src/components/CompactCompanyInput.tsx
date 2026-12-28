import { useState } from 'react';
import { TextField } from '@mui/material';

export interface CompactCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactCompanyInput({ label = 'CompactCompanyInput', onValueChange }: CompactCompanyInputProps) {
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
