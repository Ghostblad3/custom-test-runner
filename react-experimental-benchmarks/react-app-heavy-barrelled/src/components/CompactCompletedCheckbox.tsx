import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0457 } from '../barrel-components';

export interface CompactCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactCompletedCheckbox({ label = 'CompactCompletedCheckbox', defaultChecked = false, onChange }: CompactCompletedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0457 />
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
