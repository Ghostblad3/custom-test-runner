import { useState } from 'react';
import { Button, Stack, Typography } from '@mui/material';
import { Heavy0894 } from '../barrel-components';

export interface DenseGuestsStepperProps {
  initial?: number;
  min?: number;
  max?: number;
}

export function DenseGuestsStepper({ initial = 0, min = 0, max = 10 }: DenseGuestsStepperProps) {
  const [value, setValue] = useState(() => Math.min(max, Math.max(min, initial)));

  return (
    <>
      <Heavy0894 />
      {(
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <Button aria-label="decrease" disabled={value <= min} onClick={() => setValue((v) => Math.max(min, v - 1))}>
        -
      </Button>
      <Typography aria-live="polite">{value}</Typography>
      <Button aria-label="increase" disabled={value >= max} onClick={() => setValue((v) => Math.min(max, v + 1))}>
        +
      </Button>
    </Stack>
  )}
    </>
  );
}
