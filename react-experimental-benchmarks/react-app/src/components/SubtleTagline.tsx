import { Typography } from '@mui/material';

export interface SubtleTaglineProps {
  text?: string;
}

export function SubtleTagline({ text = 'SubtleTagline' }: SubtleTaglineProps) {
  return <Typography>{text}</Typography>;
}
