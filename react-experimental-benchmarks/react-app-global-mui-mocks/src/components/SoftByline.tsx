import { Typography } from '@mui/material';

export interface SoftBylineProps {
  text?: string;
}

export function SoftByline({ text = 'SoftByline' }: SoftBylineProps) {
  return <Typography>{text}</Typography>;
}
