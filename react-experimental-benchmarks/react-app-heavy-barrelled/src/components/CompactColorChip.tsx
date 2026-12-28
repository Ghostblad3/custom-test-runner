import { Chip } from '@mui/material';
import { Heavy0191 } from '../barrel-components';

export interface CompactColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactColorChip({ label = 'CompactColorChip', onDelete }: CompactColorChipProps) {
  return (
    <>
      <Heavy0191 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
