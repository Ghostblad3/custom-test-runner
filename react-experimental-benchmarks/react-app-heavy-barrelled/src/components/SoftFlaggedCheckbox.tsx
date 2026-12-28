import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0007 } from '../barrel-components';

export interface SoftFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftFlaggedCheckbox({ label = 'SoftFlaggedCheckbox', defaultChecked = false, onChange }: SoftFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0007 />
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
