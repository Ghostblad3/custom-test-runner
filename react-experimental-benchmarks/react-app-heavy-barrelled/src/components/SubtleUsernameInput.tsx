import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0723 } from '../barrel-components';

export interface SubtleUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleUsernameInput({ label = 'SubtleUsernameInput', onValueChange }: SubtleUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0723 />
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
