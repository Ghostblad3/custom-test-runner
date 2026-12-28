import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0945 } from '../barrel-components';

export interface CompactSelectAllCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactSelectAllCheckbox({ label = 'CompactSelectAllCheckbox', defaultChecked = false, onChange }: CompactSelectAllCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0945 />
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
