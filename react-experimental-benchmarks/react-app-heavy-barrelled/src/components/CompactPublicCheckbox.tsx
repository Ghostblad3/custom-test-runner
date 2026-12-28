import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0186 } from '../barrel-components';

export interface CompactPublicCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactPublicCheckbox({ label = 'CompactPublicCheckbox', defaultChecked = false, onChange }: CompactPublicCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0186 />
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
