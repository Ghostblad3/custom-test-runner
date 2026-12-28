import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0158 } from '../barrel-components';

export interface InlineApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineApiKeyInput({ label = 'InlineApiKeyInput', onValueChange }: InlineApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0158 />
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
