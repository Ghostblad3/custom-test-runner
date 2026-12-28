import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtlePhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtlePhoneInput({ label = 'SubtlePhoneInput', onValueChange }: SubtlePhoneInputProps) {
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
