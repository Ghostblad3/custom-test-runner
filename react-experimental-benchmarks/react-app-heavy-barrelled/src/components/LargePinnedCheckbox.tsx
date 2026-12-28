import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0167 } from '../barrel-components';

export interface LargePinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargePinnedCheckbox({ label = 'LargePinnedCheckbox', defaultChecked = false, onChange }: LargePinnedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0167 />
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
