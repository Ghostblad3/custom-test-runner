import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0862 } from '../barrel-components';

export interface InlineUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineUsernameInput({ label = 'InlineUsernameInput', onValueChange }: InlineUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0862 />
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
