import { useEffect, useRef, useState, ReactNode } from 'react';
import QRCode from 'qrcode';

interface QRCodeDisplayProps {
  value: string;
  size?: number;
  downloadable?: boolean;
  fileName?: string;
  children?: ReactNode;
}

export function QRCodeDisplay({ value, size = 128, downloadable = false, fileName = 'qrcode', children }: QRCodeDisplayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, value, {
        width: size,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
      });
    }

    QRCode.toDataURL(value, {
      width: size,
      margin: 2,
    }).then(setDataUrl);
  }, [value, size]);

  const handleDownload = () => {
    if (dataUrl) {
      const link = document.createElement('a');
      link.download = `${fileName}.png`;
      link.href = dataUrl;
      link.click();
    }
  };

  if (downloadable && children) {
    return (
      <div onClick={handleDownload} className="cursor-pointer">
        {children}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <canvas ref={canvasRef} className="rounded-lg border bg-background" />
      {downloadable && (
        <button
          onClick={handleDownload}
          className="text-sm text-primary hover:underline"
        >
          Download QR Code
        </button>
      )}
    </div>
  );
}