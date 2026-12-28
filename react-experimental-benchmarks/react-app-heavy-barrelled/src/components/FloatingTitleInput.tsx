import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0446 } from '../barrel-components';

export interface FloatingTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingTitleInput({ label = 'FloatingTitleInput', onValueChange }: FloatingTitleInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0446 />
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
