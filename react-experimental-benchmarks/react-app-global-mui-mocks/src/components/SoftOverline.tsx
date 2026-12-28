import { Typography } from '@mui/material';

export interface SoftOverlineProps {
  text?: string;
}

export function SoftOverline({ text = 'SoftOverline' }: SoftOverlineProps) {
  return <Typography>{text}</Typography>;
}
