import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';

export const PrintQR: React.FC<{ value: string; size?: number }> = ({ value, size = 128 }) => {
  return (
    <div className="p-2 bg-white rounded-xl shadow-lg inline-block">
      <QRCodeCanvas value={value} size={size} />
    </div>
  );
};
