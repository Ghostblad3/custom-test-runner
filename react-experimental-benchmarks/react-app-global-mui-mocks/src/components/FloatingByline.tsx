import { Typography } from '@mui/material';

export interface FloatingBylineProps {
  text?: string;
}

export function FloatingByline({ text = 'FloatingByline' }: FloatingBylineProps) {
  return <Typography>{text}</Typography>;
}
