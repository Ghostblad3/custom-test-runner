import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0255 } from '../barrel-components';

export interface PrimarySlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimarySlugInput({ label = 'PrimarySlugInput', onValueChange }: PrimarySlugInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0255 />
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
