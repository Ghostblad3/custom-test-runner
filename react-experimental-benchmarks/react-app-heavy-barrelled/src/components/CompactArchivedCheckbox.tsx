import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0283 } from '../barrel-components';

export interface CompactArchivedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactArchivedCheckbox({ label = 'CompactArchivedCheckbox', defaultChecked = false, onChange }: CompactArchivedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0283 />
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
