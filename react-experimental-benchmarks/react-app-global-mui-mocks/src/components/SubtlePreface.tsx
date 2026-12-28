import { Typography } from '@mui/material';

export interface SubtlePrefaceProps {
  text?: string;
}

export function SubtlePreface({ text = 'SubtlePreface' }: SubtlePrefaceProps) {
  return <Typography>{text}</Typography>;
}
