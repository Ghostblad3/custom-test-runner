import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0685 } from '../barrel-components';

export interface SubtlePinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtlePinnedCheckbox({ label = 'SubtlePinnedCheckbox', defaultChecked = false, onChange }: SubtlePinnedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0685 />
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
