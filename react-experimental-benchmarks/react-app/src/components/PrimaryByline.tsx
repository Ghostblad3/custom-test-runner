import { Typography } from '@mui/material';

export interface PrimaryBylineProps {
  text?: string;
}

export function PrimaryByline({ text = 'PrimaryByline' }: PrimaryBylineProps) {
  return <Typography>{text}</Typography>;
}
