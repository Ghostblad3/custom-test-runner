import { Typography } from '@mui/material';

export interface LargeBylineProps {
  text?: string;
}

export function LargeByline({ text = 'LargeByline' }: LargeBylineProps) {
  return <Typography>{text}</Typography>;
}
