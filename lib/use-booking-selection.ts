'use client';

import { useState } from 'react';

type TransferType = 'shuttle' | 'private';
type Vehicle = 'vito' | 'sprinter';

type Selection = {
  transferType: TransferType;
  vehicle: Vehicle;
  passengers: number;
  autoSelectedSprinter: boolean;
};

// Keep the capacity decision atomic. Changing a service or vehicle must never
// change the number of passengers (or cause their name fields to be removed).
export function useBookingSelection(initialTransferType: TransferType = 'shuttle') {
  const [selection, setSelection] = useState<Selection>({
    transferType: initialTransferType,
    vehicle: 'vito',
    passengers: 1,
    autoSelectedSprinter: false,
  });

  function setTransferType(transferType: TransferType) {
    setSelection(current => {
      const needsSprinter = transferType === 'private' && current.passengers > 5 && current.vehicle === 'vito';
      return {
        ...current,
        transferType,
        vehicle: needsSprinter ? 'sprinter' : current.vehicle,
        autoSelectedSprinter: needsSprinter || (transferType === 'private' && current.autoSelectedSprinter),
      };
    });
  }

  function setPassengers(passengers: number) {
    if (!Number.isInteger(passengers) || passengers < 1 || passengers > 16) return;
    setSelection(current => {
      const needsSprinter = current.transferType === 'private' && passengers > 5 && current.vehicle === 'vito';
      return {
        ...current,
        passengers,
        vehicle: needsSprinter ? 'sprinter' : current.vehicle,
        autoSelectedSprinter: passengers > 5 && (needsSprinter || current.autoSelectedSprinter),
      };
    });
  }

  function setVehicle(vehicle: Vehicle) {
    setSelection(current => {
      if (vehicle === 'vito' && current.passengers > 5) return current;
      return { ...current, vehicle, autoSelectedSprinter: false };
    });
  }

  return { ...selection, setTransferType, setPassengers, setVehicle };
}
