import { Chip } from '@mui/material';
import { Heavy0100 } from '../barrel-components';

export interface SubtleTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleTagChip({ label = 'SubtleTagChip', onDelete }: SubtleTagChipProps) {
  return (
    <>
      <Heavy0100 />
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
