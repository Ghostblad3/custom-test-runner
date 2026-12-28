import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0961 } from '../barrel-components';

export interface PrimaryReadCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimaryReadCheckbox({ label = 'PrimaryReadCheckbox', defaultChecked = false, onChange }: PrimaryReadCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0961 />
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
