import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0531 } from '../barrel-components';

export interface FloatingSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingSlugInput({ label = 'FloatingSlugInput', onValueChange }: FloatingSlugInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0531 />
      {(
    <TextField
      label={label}
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onValueChange?.(e.target.value);
      }}
    />
  )}
    </>
  );
}
