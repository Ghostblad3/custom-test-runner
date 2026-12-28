import { useState } from 'react';
import { TextField } from '@mui/material';

export interface CompactAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactAddressInput({ label = 'CompactAddressInput', onValueChange }: CompactAddressInputProps) {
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
