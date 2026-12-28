import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0931 } from '../barrel-components';

export interface SubtleVisibleCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleVisibleCheckbox({ label = 'SubtleVisibleCheckbox', defaultChecked = false, onChange }: SubtleVisibleCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0931 />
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
