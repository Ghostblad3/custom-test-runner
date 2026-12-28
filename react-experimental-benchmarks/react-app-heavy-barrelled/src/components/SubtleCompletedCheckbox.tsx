import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0719 } from '../barrel-components';

export interface SubtleCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleCompletedCheckbox({ label = 'SubtleCompletedCheckbox', defaultChecked = false, onChange }: SubtleCompletedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0719 />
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
