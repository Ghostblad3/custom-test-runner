import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0170 } from '../barrel-components';

export interface CompactEnabledCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactEnabledCheckbox({ label = 'CompactEnabledCheckbox', defaultChecked = false, onChange }: CompactEnabledCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0170 />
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
