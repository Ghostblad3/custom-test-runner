import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0083 } from '../barrel-components';

export interface CompactAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactAgreeCheckbox({ label = 'CompactAgreeCheckbox', defaultChecked = false, onChange }: CompactAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0083 />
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
