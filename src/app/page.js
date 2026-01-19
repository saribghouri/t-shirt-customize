"use client";
import { useState, useRef } from 'react';
import { Upload, RotateCcw } from 'lucide-react';

export default function Page() {
  const [uploadedLogo, setUploadedLogo] = useState(null);
  const [logoSize, setLogoSize] = useState(150);
  const [logoRotation, setLogoRotation] = useState(0);
  const [logoPosition, setLogoPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [shirtColor, setShirtColor] = useState('white');
  const [quantity, setQuantity] = useState(1);
  const fileInputRef = useRef(null);


  const calculatePrice = () => {
    const basePrice = 20.00;
    const digitizingFee = uploadedLogo ? 5.00 : 0.00;
    const pricePerItem = basePrice + digitizingFee;
    const subtotal = pricePerItem * quantity;


    const discount = quantity >= 10 ? subtotal * 0.10 : 0;
    const total = subtotal - discount;

    return {
      basePrice,
      digitizingFee,
      pricePerItem,
      subtotal,
      discount,
      total,
      hasDiscount: quantity >= 10
    };
  };

  const priceBreakdown = calculatePrice();

  const checkCollision = () => {
    if (!uploadedLogo) return false;
    
 
    const printableWidth = 192;
    const printableHeight = 256;
    
  
    const rad = (logoRotation * Math.PI) / 180;
    const  rotatedWidth = Math.abs(logoSize * Math.cos(rad)) + Math.abs(logoSize * Math.sin(rad));
    const rotatedHeight = Math.abs(logoSize * Math.sin(rad)) + Math.abs(logoSize * Math.cos(rad));
   
    const exceedsLeft = logoPosition.x - rotatedWidth / 2 < -printableWidth / 2;
    const exceedsRight = logoPosition.x + rotatedWidth / 2 > printableWidth / 2;
    const exceedsTop = logoPosition.y - rotatedHeight / 2 < -printableHeight / 2;
    const exceedsBottom = logoPosition.y + rotatedHeight / 2 > printableHeight / 2;
    
    return exceedsLeft || exceedsRight || exceedsTop || exceedsBottom;
  };

  const hasCollision = checkCollision();

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file && (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/jpg')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedLogo(event.target.result);
        setLogoPosition({ x: 0, y: 0 });
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please upload a PNG or JPG image');
    }
  };

  const handleReset = () => {
    setUploadedLogo(null);
    setLogoSize(150);
    setLogoPosition({ x: 0, y: 0 });
    setLogoRotation(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({
      x: e.clientX - logoPosition.x,
      y: e.clientY - logoPosition.y
    });
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;

      const maxX = 80;
      const maxY = 100;
      const minX = -80;
      const minY = -50;

      setLogoPosition({
        x: Math.max(minX, Math.min(maxX, newX)),
        y: Math.max(minY, Math.min(maxY, newY))
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            T-Shirt Previewer
          </h1>
          <p className="text-gray-600">
            Upload your vector logo and visualize it on apparel
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Controls
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Vector/Logo
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png, image/jpeg, image/jpg"
                onChange={handleFileUpload}
                className="hidden"
                id="logo-upload"
              />
              <label
                htmlFor="logo-upload"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
              >
                <Upload size={20} />
                Upload Vector/Logo
              </label>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                T-Shirt Color
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setShirtColor('white')}
                  className={`w-16 h-16 rounded-lg border-4 bg-white ${shirtColor === 'white' ? 'border-blue-600' : 'border-gray-300'
                    } transition-all hover:scale-105`}
                >
                  <span className="sr-only">White</span>
                </button>
                <button
                  onClick={() => setShirtColor('black')}
                  className={`w-16 h-16 rounded-lg border-4 bg-black ${shirtColor === 'black' ? 'border-blue-600' : 'border-gray-300'
                    } transition-all hover:scale-105`}
                >
                  <span className="sr-only">Black</span>
                </button>
              </div>
            </div>

            {uploadedLogo && (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Logo Size: {logoSize}px
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="300"
                    value={logoSize}
                    onChange={(e) => setLogoSize(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

             


             
<div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Logo Rotation: {logoRotation}°
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={logoRotation}
                    onChange={(e) => setLogoRotation(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                {hasCollision && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800 font-medium">
                      ⚠️ Warning: Logo is outside the printable area!
                    </p>
                  </div>
                )}

                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800 font-medium mb-1">
                    💡 Pro Tips:
                  </p>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Drag the logo to reposition it</li>
                    <li>• Use the slider to resize</li>
                    <li>• Logo stays within printable area</li>
                  </ul>
                </div>

                <button
                  onClick={handleReset}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  <RotateCcw size={20} />
                  Reset
                </button>
              </>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Preview
            </h2>

            <div
              className={`relative w-full aspect-square flex items-center justify-center rounded-lg overflow-hidden ${shirtColor === 'white' ? 'bg-gray-100' : 'bg-gray-800'
                }`}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={shirtColor === 'white'
                    ? '/282515_WQMA1700SLUBSSTEEBRANDINGWhiteFront_1200x.webp'
                    : '/BlackTShirts.png'
                  }
                  alt={`${shirtColor} t-shirt`}
                  className="w-full h-full object-contain"
                />

                {uploadedLogo && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-48 h-64 border-2 border-dashed border-blue-400 opacity-30 rounded-lg mt-8" />
                  </div>
                )}

                {uploadedLogo && (
                  <div
                    className="absolute cursor-move select-none"
                    style={{
                      width: `${logoSize}px`,
                      height: `${logoSize}px`,
                      transform: `translate(${logoPosition.x}px, ${logoPosition.y}px) rotate(${logoRotation}deg)`,
                      transition: isDragging ? 'none' : 'transform 0.1s',
                      border: hasCollision ? '3px solid red' : 'none',
                      borderRadius: '4px'
                    }}
                    onMouseDown={handleMouseDown}
                  >
                    <img
                      src={uploadedLogo}
                      alt="Uploaded logo"
                      className="w-full h-full object-contain drop-shadow-lg"
                      draggable="false"
                    />
                  </div>
                )}
              </div>

              {!uploadedLogo && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className={`text-center ${shirtColor === 'white' ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                    Upload a logo to see preview
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>


        <div className="max-w-6xl mx-auto mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            💰 Price Calculator
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                max="1000"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none text-lg font-semibold"
                placeholder="Enter quantity"
              />


              {quantity >= 10 && (
                <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800 font-medium">
                    🎉 Bulk Discount Applied! Save 10%
                  </p>
                </div>
              )}

              {quantity < 10 && quantity >= 5 && (
                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    💡 Order {10 - quantity} more to get 10% bulk discount!
                  </p>
                </div>
              )}
            </div>


            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Price Breakdown</h3>

              <div className="space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Base Price (per shirt)</span>
                  <span className="font-medium">${priceBreakdown.basePrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span className="flex items-center gap-2">
                    Digitizing Fee
                    {uploadedLogo && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Added</span>}
                  </span>
                  <span className="font-medium">
                    {uploadedLogo ? `+$${priceBreakdown.digitizingFee.toFixed(2)}` : '$0.00'}
                  </span>
                </div>

                <div className="border-t border-gray-300 pt-2">
                  <div className="flex justify-between text-gray-700">
                    <span>Price per item</span>
                    <span className="font-medium">${priceBreakdown.pricePerItem.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Quantity</span>
                  <span className="font-medium">× {quantity}</span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-medium">${priceBreakdown.subtotal.toFixed(2)}</span>
                </div>

                {priceBreakdown.hasDiscount && (
                  <div className="flex justify-between text-green-600">
                    <span>Bulk Discount (10%)</span>
                    <span className="font-medium">-${priceBreakdown.discount.toFixed(2)}</span>
                  </div>
                )}

                <div className="border-t-2 border-gray-400 pt-3 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-800">Total Quote:</span>
                    <span className="text-3xl font-bold text-blue-600">
                      ${priceBreakdown.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Summary:</strong> {quantity} {quantity === 1 ? 'shirt' : 'shirts'}
              {uploadedLogo && ' with custom logo digitizing'}
              {priceBreakdown.hasDiscount && ' (10% bulk discount applied)'}
              {' = '}
              <span className="text-blue-700 font-bold text-lg">
                ${priceBreakdown.total.toFixed(2)}
              </span>
            </p>
          </div>
        </div>


      </div>
    </div>
  );
}
