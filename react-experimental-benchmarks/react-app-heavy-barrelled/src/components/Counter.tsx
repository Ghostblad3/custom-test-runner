import { useState } from 'react';
import { Button, Stack, Typography } from '@mui/material';
import { Heavy0093 } from '../barrel-components';

export interface CounterProps {
  initial?: number;
  step?: number;
}

export function Counter({ initial = 0, step = 1 }: CounterProps) {
  const [count, setCount] = useState(initial);

  return (
    <>
      <Heavy0093 />
      {(
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      <Button aria-label="decrement" onClick={() => setCount((c) => c - step)}>
        -
      </Button>
      <Typography aria-live="polite">Count: {count}</Typography>
      <Button aria-label="increment" onClick={() => setCount((c) => c + step)}>
        +
      </Button>
    </Stack>
  )}
    </>
  );
}
