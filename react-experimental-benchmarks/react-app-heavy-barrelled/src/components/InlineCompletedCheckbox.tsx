import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0980 } from '../barrel-components';

export interface InlineCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineCompletedCheckbox({ label = 'InlineCompletedCheckbox', defaultChecked = false, onChange }: InlineCompletedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0980 />
      {(
    <FormControlLabel
      label={label}
      control={
        <Checkbox
          checked={checked}
          onChange={(e) => {
            setChecked(e.target.checked);
            onChange?.(e.target.checked);
          }}
        />
      }
    />
  )}
    </>
  );
}
