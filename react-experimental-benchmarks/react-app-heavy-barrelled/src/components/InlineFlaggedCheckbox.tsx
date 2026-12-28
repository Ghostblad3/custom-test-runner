import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0370 } from '../barrel-components';

export interface InlineFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineFlaggedCheckbox({ label = 'InlineFlaggedCheckbox', defaultChecked = false, onChange }: InlineFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0370 />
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
