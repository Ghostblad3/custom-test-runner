import { Typography } from '@mui/material';

export interface PrimaryCaptionProps {
  text?: string;
}

export function PrimaryCaption({ text = 'PrimaryCaption' }: PrimaryCaptionProps) {
  return <Typography>{text}</Typography>;
}
