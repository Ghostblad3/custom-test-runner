import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostAddressInput({ label = 'GhostAddressInput', onValueChange }: GhostAddressInputProps) {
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
