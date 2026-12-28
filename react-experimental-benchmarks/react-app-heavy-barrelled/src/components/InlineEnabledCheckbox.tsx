import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0429 } from '../barrel-components';

export interface InlineEnabledCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineEnabledCheckbox({ label = 'InlineEnabledCheckbox', defaultChecked = false, onChange }: InlineEnabledCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0429 />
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
