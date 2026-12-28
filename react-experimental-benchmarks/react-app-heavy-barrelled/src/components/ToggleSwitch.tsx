import { useState } from 'react';
import { FormControlLabel, Switch } from '@mui/material';
import { Heavy0684 } from '../barrel-components';

export interface ToggleSwitchProps {
  label: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function ToggleSwitch({ label, defaultChecked = false, onChange }: ToggleSwitchProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0684 />
      {(
    <FormControlLabel
      label={label}
      control={
        <Switch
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
