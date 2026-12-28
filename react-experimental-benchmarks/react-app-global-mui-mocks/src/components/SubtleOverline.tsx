import { Typography } from '@mui/material';

export interface SubtleOverlineProps {
  text?: string;
}

export function SubtleOverline({ text = 'SubtleOverline' }: SubtleOverlineProps) {
  return <Typography>{text}</Typography>;
}
