import { Typography } from '@mui/material';

export interface GreetingProps {
  name?: string;
}

export function Greeting({ name }: GreetingProps) {
  const display = name?.trim() || 'stranger';
  return <Typography variant="h6">Hello, {display}!</Typography>;
}
