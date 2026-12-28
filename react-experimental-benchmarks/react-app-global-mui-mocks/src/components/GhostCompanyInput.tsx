import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostCompanyInput({ label = 'GhostCompanyInput', onValueChange }: GhostCompanyInputProps) {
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
