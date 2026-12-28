import { Typography } from '@mui/material';

export interface SubtleBylineProps {
  text?: string;
}

export function SubtleByline({ text = 'SubtleByline' }: SubtleBylineProps) {
  return <Typography>{text}</Typography>;
}
