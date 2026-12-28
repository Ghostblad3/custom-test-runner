import { Typography } from '@mui/material';

export interface FloatingOverlineProps {
  text?: string;
}

export function FloatingOverline({ text = 'FloatingOverline' }: FloatingOverlineProps) {
  return <Typography>{text}</Typography>;
}
