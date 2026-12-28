import { useState } from 'react';
import { TextField } from '@mui/material';

export interface CompactPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactPhoneInput({ label = 'CompactPhoneInput', onValueChange }: CompactPhoneInputProps) {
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
