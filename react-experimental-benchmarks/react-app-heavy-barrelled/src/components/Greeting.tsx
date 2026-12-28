import { Typography } from '@mui/material';
import { Heavy0942 } from '../barrel-components';

export interface GreetingProps {
  name?: string;
}

export function Greeting({ name }: GreetingProps) {
  const display = name?.trim() || 'stranger';
  return (
    <>
      <Heavy0942 />
      {<Typography variant="h6">Hello, {display}!</Typography>}
    </>
  );
}
