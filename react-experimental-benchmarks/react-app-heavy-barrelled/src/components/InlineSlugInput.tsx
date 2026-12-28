import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0200 } from '../barrel-components';

export interface InlineSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineSlugInput({ label = 'InlineSlugInput', onValueChange }: InlineSlugInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0200 />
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
