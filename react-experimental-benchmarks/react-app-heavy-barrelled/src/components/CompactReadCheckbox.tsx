import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0061 } from '../barrel-components';

export interface CompactReadCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactReadCheckbox({ label = 'CompactReadCheckbox', defaultChecked = false, onChange }: CompactReadCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0061 />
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
