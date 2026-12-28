import { Typography } from '@mui/material';

export interface FloatingHintProps {
  text?: string;
}

export function FloatingHint({ text = 'FloatingHint' }: FloatingHintProps) {
  return <Typography>{text}</Typography>;
}
