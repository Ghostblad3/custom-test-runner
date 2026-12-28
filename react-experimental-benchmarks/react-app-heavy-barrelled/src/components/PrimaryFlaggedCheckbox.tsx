import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0686 } from '../barrel-components';

export interface PrimaryFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimaryFlaggedCheckbox({ label = 'PrimaryFlaggedCheckbox', defaultChecked = false, onChange }: PrimaryFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0686 />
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
