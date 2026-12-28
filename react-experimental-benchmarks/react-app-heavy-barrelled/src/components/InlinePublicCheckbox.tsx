import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0365 } from '../barrel-components';

export interface InlinePublicCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlinePublicCheckbox({ label = 'InlinePublicCheckbox', defaultChecked = false, onChange }: InlinePublicCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0365 />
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
