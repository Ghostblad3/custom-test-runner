import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleAddressInput({ label = 'SubtleAddressInput', onValueChange }: SubtleAddressInputProps) {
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
