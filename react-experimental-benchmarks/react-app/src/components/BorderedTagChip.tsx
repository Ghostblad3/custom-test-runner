import { Chip } from '@mui/material';

export interface BorderedTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedTagChip({ label = 'BorderedTagChip', onDelete }: BorderedTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
