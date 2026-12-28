import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0210 } from '../barrel-components';

export interface LargeFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeFlaggedCheckbox({ label = 'LargeFlaggedCheckbox', defaultChecked = false, onChange }: LargeFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0210 />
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
