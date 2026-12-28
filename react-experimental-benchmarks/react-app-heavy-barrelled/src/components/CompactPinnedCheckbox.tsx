import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0638 } from '../barrel-components';

export interface CompactPinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactPinnedCheckbox({ label = 'CompactPinnedCheckbox', defaultChecked = false, onChange }: CompactPinnedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0638 />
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
