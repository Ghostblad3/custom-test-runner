import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0932 } from '../barrel-components';

export interface GhostTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostTermsCheckbox({ label = 'GhostTermsCheckbox', defaultChecked = false, onChange }: GhostTermsCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0932 />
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
