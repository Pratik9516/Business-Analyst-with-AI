
import React from 'react';

export default function InvoicePreview({
  settings: s,
  items,
  totals,
  invoiceDetails
}) {
  const {
    totalQuantity = 0,
    subTotal = 0,
    totalTax = 0,
    totalDiscount = 0,
    grandTotal = 0,
    received = 0,
    balance = 0,
    youSaved = 0
  } = totals || {};

  const {
    invoiceNumber = 'INV-001',
    invoiceDate = new Date().toLocaleDateString('en-IN'),
    dueDate = new Date(Date.now() + 15 * 86400000).toLocaleDateString('en-IN'),
    partyName = 'Acme Corp',
    partyPhone = '+91 9876543210',
    partyAddress = '123 Business St, Tech Park, City',
    partyGSTIN = '27BBBBB0000B1Z6'
  } = invoiceDetails || {};

  // Normalize selected layout for preview
  if (!s) return null;
  const activeTheme = s.selectedLayout || s.regularLayoutTheme || 'GST Theme 1';
  s.selectedLayout = activeTheme;

  // Mock IndianRupee since the original used lucide-react but we just use text or simple SVG for preview if needed
  const currencySymbol = s.businessCurrency || '₹';

  // Map incoming items to the shape expected by the preview templates
  // The templates expect properties like itemDescription, hsnCode, quantity, price, discount, cgst, sgst, totalAmount
  // Or they expect some specific keys depending on the theme. We map them appropriately.
  const dItems = items && items.length > 0 ? items.map((item, idx) => ({
    itemDescription: item.itemDescription || item.name || 'Product',
    hsnCode: item.hsnCode || item.hsn || '1234',
    quantity: item.quantity || item.qty || 1,
    price: item.price || item.rate || item.salePrice || 0,
    discount: item.discount || item.disc || 0,
    cgst: item.cgst || (item.tax / 2) || 0,
    sgst: item.sgst || (item.tax / 2) || 0,
    totalAmount: item.totalAmount || item.amount || item.total || 0,
    unit: item.unit || 'PCS'
  })) : [
    { itemDescription: 'Sample Product A', hsnCode: '8471', quantity: 2, unit: 'PCS', price: 500, discount: 50, cgst: 9, sgst: 9, totalAmount: 950 },
    { itemDescription: 'Sample Product B', hsnCode: '8473', quantity: 1, unit: 'PCS', price: 1200, discount: 0, cgst: 6, sgst: 6, totalAmount: 1344 },
  ];

  // Helper variables used across templates
  const primaryColor = s.primaryColor || s.regularThemeColor || s.invoiceThemeColor || '#2563EB';
  const headerBg = s.headerBg || '#FFFFFF';
  const headerText = s.headerText || '#111827';
  const footerBg = s.footerColor || '#F9FAFB';

  // Format amount wrapper
  const formatAmount = (amt) => {
    const num = Number(amt) || 0;
    return num.toLocaleString('en-IN', {
      minimumFractionDigits: s.amountWithDecimal ? 2 : 0,
      maximumFractionDigits: s.amountWithDecimal ? 2 : 0
    });
  };

  if (s.selectedLayout === 'Minimalist Theme' || s.selectedLayout === 'minimalist') {
    return (
      <div
        className="bg-white shadow-xl mx-auto overflow-hidden relative flex flex-col"
        style={{
          marginTop: s.extraSpaceTop ? `${s.extraSpaceTop}px` : 0,
          width: 480,
          fontFamily: "'Poppins', 'Roboto', sans-serif",
          color: '#000000',
          fontSize: '9px',
          lineHeight: '1.4',
          minHeight: '600px',
        }}
      >
        <div className="p-4 flex flex-col h-full">
          {/* Header Section */}
          <div className="flex justify-between items-start mb-3">
            <div className="w-[200px]">
              <div className="text-white text-[16px] font-bold text-center py-2 mb-2 tracking-wide uppercase" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>
                {(s.transactionNames && s.transactionNames['Invoice']) || 'Tax Invoice'}
              </div>
              <div className="font-bold text-[14px] leading-tight mb-1" style={{ color: s.primaryColor || '#0C7DA8',  }}>{s.companyName || 'My Company'}</div>
              <div className="text-gray-700 leading-tight">
                <span className="text-[8px]" style={{ color: s.primaryColor || '#0C7DA8',  }}>Phone:</span><br/>{s.phone || '9913039185'}
              </div>
              <div className="text-gray-700 leading-tight mt-1">
                <span className="text-[8px]" style={{ color: s.primaryColor || '#0C7DA8',  }}>Email:</span><br/>{s.email || 'company@email.com'}
              </div>
            </div>
            <div className="w-[60px] h-[60px] bg-gray-200 flex items-center justify-center text-gray-500 text-[9px]">
              {s.printLogo && s.logoUrl ? <img src={s.logoUrl} className="w-full h-full object-contain" alt="logo" /> : 'Image'}
            </div>
          </div>

          <div className="border-b border-[#0C7DA8] mb-3"></div>

          {/* 3 Column Grid */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            <div>
              <div className="text-gray-700 flex justify-between items-center mb-1"><span className="text-[10px]" style={{ color: s.primaryColor || '#0C7DA8',  }}>Invoice No.:</span><span className="text-[12px] font-bold" style={{ color: s.primaryColor || '#0C7DA8',  }}>#1</span></div>
              <div className="text-gray-700 flex justify-between"><span>Invoice Date:</span><span>29/05/2020</span></div>
              <div className="text-gray-700 flex justify-between"><span>Invoice Time:</span><span>12:30 PM</span></div>
              <div className="text-gray-700 flex justify-between"><span>Place of Supply:</span><span>29-Karnataka</span></div>
              <div className="text-gray-700 flex justify-between"><span>PO date:</span><span>29/05/2020</span></div>
            </div>
            <div>
              <div className="font-bold text-[10px] mb-1" style={{ color: s.primaryColor || '#0C7DA8',  }}>Bill To:</div>
              <div className="font-bold">Classic Enterprises Pvt Ltd.</div>
              <div className="text-gray-700 leading-tight">Mehta Textiles , Marathali Road, Bangalore, Karnataka, 560034</div>
              <div className="text-gray-700 flex justify-between mt-1"><span>Contact No.:</span><span>1237894560</span></div>
              <div className="text-gray-700 flex justify-between"><span>GSTIN Number:</span><span>28VGVGV7878V1ZS</span></div>
              <div className="text-gray-700 flex justify-between"><span>State:</span><span>29-Karnataka</span></div>
            </div>
            <div>
              <div className="font-bold text-[10px] mb-1" style={{ color: s.primaryColor || '#0C7DA8',  }}>Transportation Details:</div>
              <div className="text-gray-700 flex justify-between"><span>Transport Name:</span><span className="text-right">ARYION interstate Transport<br/>service</span></div>
              <div className="text-gray-700 flex justify-between mt-1"><span>Vehicle Number:</span><span>KA BABA 7878</span></div>
              <div className="text-gray-700 flex justify-between"><span>Delivery Date:</span><span>05- Jun - 2020</span></div>
            </div>
          </div>

          {/* Item Table */}
          <table className="w-full text-left border-collapse border border-[#CFCFCF] mb-3">
            <thead>
              <tr className="text-white font-bold text-[9px]" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>
                {s.showSNo !== false && <th className="p-1 border-r border-[#CFCFCF]">#</th>}
                {s.showDescription !== false && <th className="p-1 border-r border-[#CFCFCF]">Item name</th>}
                {s.showHSN !== false && <th className="p-1 border-r border-[#CFCFCF]">HSN/ SAC</th>}
                {s.showQuantity !== false && <th className="p-1 text-center border-r border-[#CFCFCF]">Quantity</th>}
                {s.showRate !== false && <th className="p-1 text-right border-r border-[#CFCFCF]">Price/ unit</th>}
                {s.showDiscount !== false && <th className="p-1 text-right border-r border-[#CFCFCF]">Discount</th>}
                {s.showTax !== false && <th className="p-1 text-right border-r border-[#CFCFCF]">GST</th>}
                <th className="p-1 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b border-[#CFCFCF]">
                {s.showSNo !== false && <td className="p-1 border-r border-[#CFCFCF]">1</td>}
                {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#CFCFCF]">Crompton Rigged Ceiling Fan- Blue</td>}
                {s.showHSN !== false && <td className="p-1 border-r border-[#CFCFCF]">1452</td>}
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#CFCFCF]">2</td>}
                {s.showRate !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 1,568.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 62.72 (2%)</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 153.66 (5%)</td>}
                <td className="p-1 text-right">₹ 3,275.94</td>
              </tr>
              <tr className="bg-white border-b border-[#CFCFCF]">
                {s.showSNo !== false && <td className="p-1 border-r border-[#CFCFCF]">2</td>}
                {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#CFCFCF]">Panasonic 10W LED Bulb</td>}
                {s.showHSN !== false && <td className="p-1 border-r border-[#CFCFCF]">8475</td>}
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#CFCFCF]">5 + 1</td>}
                {s.showRate !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 123.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 0.00 (0%)</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 18.45 (3%)</td>}
                <td className="p-1 text-right">₹ 645.95</td>
              </tr>
              <tr className="bg-white border-b border-[#CFCFCF]">
                {s.showSNo !== false && <td className="p-1 border-r border-[#CFCFCF]">3</td>}
                {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#CFCFCF]">Sony BRAVIA 32 inch Android Smart Tv</td>}
                {s.showHSN !== false && <td className="p-1 border-r border-[#CFCFCF]">4528</td>}
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#CFCFCF]">1</td>}
                {s.showRate !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 45,000.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 2,250.00 (5%)</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 5,130.00 (12%)</td>}
                <td className="p-1 text-right">₹ 47,880.00</td>
              </tr>
              <tr className="bg-white border-b border-[#CFCFCF]">
                {s.showSNo !== false && <td className="p-1 border-r border-[#CFCFCF]">4</td>}
                {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#CFCFCF]">Sony BRAVIA 32 inch Android Smart Tv</td>}
                {s.showHSN !== false && <td className="p-1 border-r border-[#CFCFCF]">4528</td>}
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#CFCFCF]">1</td>}
                {s.showRate !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 45,000.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 0.00 (0%)</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 5,400.00 (12%)</td>}
                <td className="p-1 text-right">₹ 50,400.00</td>
              </tr>
              {/* Total Row */}
              <tr className="text-white font-bold border-b border-[#CFCFCF]" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>
                <td colSpan={1 + (s.showSNo !== false ? 1 : 0) + (s.showDescription !== false ? 1 : 0) + (s.showHSN !== false ? 1 : 0) - 1} className="p-1 border-r border-[#CFCFCF]">Total</td>
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#CFCFCF]">9 + 1</td>}
                {s.showRate !== false && <td className="p-1 border-r border-[#CFCFCF]"></td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 2,312.72</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#CFCFCF]">₹ 10,702.11</td>}
                <td className="p-1 text-right">₹ 1,02,201.89</td>
              </tr>
            </tbody>
          </table>

          {/* Bottom Section */}
          <div className="flex gap-4 mt-auto">
            {/* Left Col */}
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex gap-2">
                {s.printBankDetails ? (
                  <>
                    {s.bankQrCodeUrl && (
                      <div className="w-[45px] h-[45px] bg-white border border-gray-300 p-0.5 rounded">
                        <img src={s.bankQrCodeUrl} className="w-full h-full object-contain" alt="QR" />
                      </div>
                    )}
                    <div className="flex flex-col gap-0.5 justify-center">
                      <div className="font-bold text-[10px]" style={{ color: s.primaryColor || '#0C7DA8',  }}>Pay To:</div>
                      <div>Bank Name: {s.bankName || 'ICICI BANK'}</div>
                      <div>Bank Account No.: {s.bankAccountNumber || '1234567890'}</div>
                      <div>Bank IFSC code: {s.bankIfscCode || 'IFSC000123'}</div>
                    </div>
                  </>
                ) : <div />}
              </div>
              {s.printBankDetails && s.bankQrCodeUrl && (
                <div><span className="bg-emerald-500 text-white px-1 font-bold text-[8px] rounded italic">UPI</span><span className="bg-emerald-500 text-white px-1 font-bold text-[8px] rounded ml-0.5">PAY NOW</span></div>
              )}
              
              <div>
                <div className="font-bold text-[11px]" style={{ color: s.primaryColor || '#0C7DA8',  }}>Invoice Amount In Words</div>
                <div>One Lakh Two Thousand Four Hundred Fifty Two Rupees only</div>
              </div>
              
              <div>
                <div className="font-bold text-[11px]" style={{ color: s.primaryColor || '#0C7DA8',  }}>Terms And Conditions</div>
                <div>{s.invoiceNotes || 'Thanks for doing business with us!'}</div>
              </div>

              <div className="mt-2">
                <div>For : {s.companyName || 'My Company'}</div>
                {s.printSignature !== false ? (
                  s.signatureUrl ? <img src={s.signatureUrl} alt="Sign" className="w-[60px] h-[40px] object-contain my-1 mx-auto" /> : <div className="w-[60px] h-[40px] bg-gray-200 flex items-center justify-center text-[9px] text-gray-500 my-1 mx-auto">Sign</div>
                ) : <div className="h-[40px] my-1"></div>}
                <div className="font-bold text-[10px]">{s.signatureText || 'Authorized Signatory'}</div>
              </div>
            </div>
            {/* Right Col Summary Table */}
            <div className="w-[180px]">
              <table className="w-full text-left border-collapse border border-[#CFCFCF]">
                <tbody>
                  <tr className="border-b border-[#CFCFCF]">
                    <td className="p-1 border-r border-[#CFCFCF]">Sub Total</td>
                    <td className="p-1 text-right">₹ 93,751.00</td>
                  </tr>
                  <tr className="border-b border-[#CFCFCF]">
                    <td className="p-1 border-r border-[#CFCFCF]">Discount</td>
                    <td className="p-1 text-right">₹ 2,312.72</td>
                  </tr>
                  {s.taxDetails !== false && (
                    <>
                      <tr className="border-b border-[#CFCFCF]">
                        <td className="p-1 border-r border-[#CFCFCF]">IGST@3%</td>
                        <td className="p-1 text-right">₹ 18.45</td>
                      </tr>
                      <tr className="border-b border-[#CFCFCF]">
                        <td className="p-1 border-r border-[#CFCFCF]">IGST@5%</td>
                        <td className="p-1 text-right">₹ 153.66</td>
                      </tr>
                      <tr className="border-b border-[#CFCFCF]">
                        <td className="p-1 border-r border-[#CFCFCF]">IGST@12%</td>
                        <td className="p-1 text-right">₹ 10,530.00</td>
                      </tr>
                      <tr className="border-b border-[#CFCFCF]">
                        <td className="p-1 border-r border-[#CFCFCF]">Ad. CESS</td>
                        <td className="p-1 text-right">₹ 61.50</td>
                      </tr>
                    </>
                  )}
                  <tr className="border-b border-[#CFCFCF]">
                    <td className="p-1 border-r border-[#CFCFCF]">Shipping</td>
                    <td className="p-1 text-right">₹ 250.00</td>
                  </tr>
                  <tr className="border-b border-[#CFCFCF]">
                    <td className="p-1 border-r border-[#CFCFCF]">Round off</td>
                    <td className="p-1 text-right">₹ 0.11</td>
                  </tr>
                  <tr className="text-white font-bold border-b border-[#CFCFCF]" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>
                    <td className="p-1 border-r border-[#CFCFCF]">Total</td>
                    <td className="p-1 text-right">₹ 1,02,452.00</td>
                  </tr>
                  <tr className="border-b border-[#CFCFCF]">
                    <td className="p-1 border-r border-[#CFCFCF]">Received</td>
                    <td className="p-1 text-right">₹ 50,000.00</td>
                  </tr>
                  <tr className="border-b border-[#CFCFCF]">
                    <td className="p-1 border-r border-[#CFCFCF]">Balance</td>
                    <td className="p-1 text-right">₹ 52,452.00</td>
                  </tr>
                  <tr className="text-white font-bold border-b border-[#CFCFCF]" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>
                    <td className="p-1 border-r border-[#CFCFCF]">You Saved</td>
                    <td className="p-1 text-right">₹ 30.32.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    );
  }

  if (s.selectedLayout === 'Modern Theme' || s.selectedLayout === 'modern') {
    return (
      <div
        className="bg-white shadow-xl mx-auto overflow-hidden relative"
        style={{
          marginTop: s.extraSpaceTop ? `${s.extraSpaceTop}px` : 0,
          width: 480,
          fontFamily: "'Poppins', 'Roboto', sans-serif",
          color: '#000000',
          fontSize: '9px',
          lineHeight: '1.4',
          minHeight: '600px',
        }}
      >
        {/* Header Section */}
        <div className="relative h-[80px] w-full mb-4">
          {/* Red Banner */}
          <div className="absolute top-0 right-0 h-[40px]  flex items-center" style={{ backgroundColor: s.primaryColor || '#E61C35', left: '160px' }}>
            <div className="text-white text-[10px] ml-4 flex items-center gap-1">
              <svg viewBox="0 0 24 24" fill="white" className="w-3 h-3"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
              {s.phone || '9913039185'}
            </div>
          </div>
          {/* Dark Charcoal Curve */}
          <div className="absolute top-0 left-0 bg-[#232A34] w-[260px] h-[80px] z-10" style={{ borderBottomRightRadius: '50px' }}>
            <div className="p-3 flex items-center gap-3">
              <div className="w-[45px] h-[45px] bg-gray-500 flex items-center justify-center text-gray-300 text-[8px]">
                {s.printLogo && s.logoUrl ? <img src={s.logoUrl} className="w-full h-full object-contain" alt="logo" /> : 'Image'}
              </div>
            </div>
            <div className="px-3 text-white font-bold text-[12px]">{s.companyName || 'My Company'}</div>
          </div>
          {/* Tax Invoice Text */}
          <div className="absolute top-[40px] right-4 z-0">
            <div className="text-[18px] font-light text-black">{(s.transactionNames && s.transactionNames['Invoice']) || 'Tax Invoice'}</div>
          </div>
        </div>

        <div className="px-3 pb-3 flex flex-col h-full">
          {/* 3 Column Grid */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            <div>
              <div className="font-bold text-[10px] mb-1" style={{ color: s.primaryColor || '#E61C35',  }}>Bill To:</div>
              <div className="font-bold">Classic Enterprises Pvt Ltd.</div>
              <div className="text-gray-700 leading-tight">Mehta Textiles , Marathali Road, Bangalore, Karnataka, 560034</div>
              <div className="text-gray-700 flex justify-between mt-1"><span>Contact No.:</span><span>1237894560</span></div>
              <div className="text-gray-700 flex justify-between"><span>GSTIN Number:</span><span>28VGVGV7878V1ZS</span></div>
              <div className="text-gray-700 flex justify-between"><span>State:</span><span>29-Karnataka</span></div>
            </div>
            <div>
              <div className="font-bold text-[10px] mb-1" style={{ color: s.primaryColor || '#E61C35',  }}>Transportation Details:</div>
              <div className="text-gray-700 flex justify-between"><span>Transport Name:</span><span className="text-right">ARYION interstate Transport<br/>service</span></div>
              <div className="text-gray-700 flex justify-between mt-1"><span>Vehicle Number:</span><span>KA BABA 7878</span></div>
              <div className="text-gray-700 flex justify-between"><span>Delivery Date:</span><span>05- Jun - 2020</span></div>
            </div>
            <div>
              <div className="text-gray-700 flex justify-between mt-4"><span>Invoice No.:</span><span>#1</span></div>
              <div className="text-gray-700 flex justify-between"><span>Invoice Date:</span><span>29/05/2020</span></div>
              <div className="text-gray-700 flex justify-between"><span>Invoice Time:</span><span>12:30 PM</span></div>
              <div className="text-gray-700 flex justify-between"><span>Place of Supply:</span><span>29-Karnataka</span></div>
              <div className="text-gray-700 flex justify-between"><span>PO date:</span><span>29/05/2020</span></div>
            </div>
          </div>

          {/* Item Table */}
          <table className="w-full text-left border-collapse border border-[#D0D0D0] mb-2">
            <thead>
              <tr className="text-white font-bold text-[9px]" style={{ backgroundColor: s.primaryColor || '#E61C35',  }}>
                {s.showSNo !== false && <th className="p-1 border-r border-[#D0D0D0]">#</th>}
                {s.showDescription !== false && <th className="p-1 border-r border-[#D0D0D0]">Item name</th>}
                {s.showHSN !== false && <th className="p-1 border-r border-[#D0D0D0]">HSN/ SAC</th>}
                {s.showQuantity !== false && <th className="p-1 text-center border-r border-[#D0D0D0]">Quantity</th>}
                {s.showRate !== false && <th className="p-1 text-right border-r border-[#D0D0D0]">Price/ unit</th>}
                {s.showDiscount !== false && <th className="p-1 text-right border-r border-[#D0D0D0]">Discount</th>}
                {s.showTax !== false && <th className="p-1 text-right border-r border-[#D0D0D0]">GST</th>}
                <th className="p-1 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b border-[#D0D0D0]">
                {s.showSNo !== false && <td className="p-1 border-r border-[#D0D0D0]">1</td>}
                {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#D0D0D0]">Crompton Rigged Ceiling Fan- Blue</td>}
                {s.showHSN !== false && <td className="p-1 border-r border-[#D0D0D0]">1452</td>}
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#D0D0D0]">2</td>}
                {s.showRate !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 1,568.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 62.72 (2%)</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 153.66 (5%)</td>}
                <td className="p-1 text-right">₹ 3,275.94</td>
              </tr>
              <tr className="bg-white border-b border-[#D0D0D0]">
                {s.showSNo !== false && <td className="p-1 border-r border-[#D0D0D0]">2</td>}
                {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#D0D0D0]">Panasonic 10W LED Bulb</td>}
                {s.showHSN !== false && <td className="p-1 border-r border-[#D0D0D0]">8475</td>}
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#D0D0D0]">5 + 1</td>}
                {s.showRate !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 123.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 0.00 (0%)</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 18.45 (3%)</td>}
                <td className="p-1 text-right">₹ 645.95</td>
              </tr>
              <tr className="bg-white border-b border-[#D0D0D0]">
                {s.showSNo !== false && <td className="p-1 border-r border-[#D0D0D0]">3</td>}
                {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#D0D0D0]">Sony BRAVIA 32 inch Android Smart Tv</td>}
                {s.showHSN !== false && <td className="p-1 border-r border-[#D0D0D0]">4528</td>}
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#D0D0D0]">1</td>}
                {s.showRate !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 45,000.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 2,250.00 (5%)</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 5,130.00 (12%)</td>}
                <td className="p-1 text-right">₹ 47,880.00</td>
              </tr>
              <tr className="bg-white border-b border-[#D0D0D0]">
                {s.showSNo !== false && <td className="p-1 border-r border-[#D0D0D0]">4</td>}
                {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#D0D0D0]">Sony BRAVIA 32 inch Android Smart Tv</td>}
                {s.showHSN !== false && <td className="p-1 border-r border-[#D0D0D0]">4528</td>}
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#D0D0D0]">1</td>}
                {s.showRate !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 45,000.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 0.00 (0%)</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 5,400.00 (12%)</td>}
                <td className="p-1 text-right">₹ 50,400.00</td>
              </tr>
              {/* Total Row */}
              <tr className="text-white font-bold border-b border-[#D0D0D0]" style={{ backgroundColor: s.primaryColor || '#E61C35',  }}>
                <td colSpan={1 + (s.showSNo !== false ? 1 : 0) + (s.showDescription !== false ? 1 : 0) + (s.showHSN !== false ? 1 : 0) - 1} className="p-1 border-r border-[#D0D0D0]">Total</td>
                {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#D0D0D0]">9 + 1</td>}
                {s.showRate !== false && <td className="p-1 border-r border-[#D0D0D0]"></td>}
                {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 2,312.72</td>}
                {s.showTax !== false && <td className="p-1 text-right border-r border-[#D0D0D0]">₹ 10,702.11</td>}
                <td className="p-1 text-right">₹ 1,02,201.89</td>
              </tr>
            </tbody>
          </table>

          {/* Bottom Section */}
          <div className="flex gap-4 mt-auto">
            {/* Left Col */}
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex gap-2">
                {s.printBankDetails ? (
                  <>
                    {s.bankQrCodeUrl && (
                      <div className="w-[45px] h-[45px] bg-white border border-gray-300 p-0.5 rounded">
                        <img src={s.bankQrCodeUrl} className="w-full h-full object-contain" alt="QR" />
                      </div>
                    )}
                    <div className="flex flex-col gap-0.5 justify-center">
                      <div className="font-bold text-[10px]" style={{ color: s.primaryColor || '#E61C35',  }}>Pay To:</div>
                      <div>Bank Name: {s.bankName || 'ICICI BANK'}</div>
                      <div>A/C No.: {s.bankAccountNumber || '1234567890'}</div>
                      <div>IFSC code: {s.bankIfscCode || 'IFSC000123'}</div>
                    </div>
                  </>
                ) : <div />}
              </div>
              {s.printBankDetails && s.bankQrCodeUrl && (
                <div><span className="bg-emerald-500 text-white px-1 font-bold text-[8px] rounded italic">UPI</span><span className="bg-emerald-500 text-white px-1 font-bold text-[8px] rounded ml-0.5">PAY NOW</span></div>
              )}
              
              <div>
                <div className="font-bold text-[11px]" style={{ color: s.primaryColor || '#E61C35',  }}>Invoice Amount In Words</div>
                <div>One Lakh Two Thousand Four Hundred Fifty Two Rupees only</div>
              </div>
              
              <div>
                <div className="font-bold text-[11px]" style={{ color: s.primaryColor || '#E61C35',  }}>Terms And Conditions</div>
                <div>{s.invoiceNotes || 'Thanks for doing business with us!'}</div>
              </div>

              <div className="mt-2">
                <div>For : {s.companyName || 'My Company'}</div>
                {s.printSignature !== false ? (
                  s.signatureUrl ? <img src={s.signatureUrl} alt="Sign" className="w-[60px] h-[40px] object-contain my-1 mx-auto" /> : <div className="w-[60px] h-[40px] bg-gray-200 flex items-center justify-center text-[9px] text-gray-500 my-1 mx-auto">Sign</div>
                ) : <div className="h-[40px] my-1"></div>}
                <div className="font-bold text-[10px]">{s.signatureText || 'Authorized Signatory'}</div>
              </div>
            </div>
            {/* Right Col Summary Table */}
            <div className="w-[180px]">
              <table className="w-full text-left border-collapse border border-[#D0D0D0]">
                <tbody>
                  <tr className="border-b border-[#D0D0D0]">
                    <td className="p-1 border-r border-[#D0D0D0]">Sub Total</td>
                    <td className="p-1 text-right">₹ 93,751.00</td>
                  </tr>
                  <tr className="border-b border-[#D0D0D0]">
                    <td className="p-1 border-r border-[#D0D0D0]">Discount</td>
                    <td className="p-1 text-right">₹ 2,312.72</td>
                  </tr>
                  {s.taxDetails !== false && (
                    <>
                      <tr className="border-b border-[#D0D0D0]">
                        <td className="p-1 border-r border-[#D0D0D0]">IGST@3%</td>
                        <td className="p-1 text-right">₹ 18.45</td>
                      </tr>
                      <tr className="border-b border-[#D0D0D0]">
                        <td className="p-1 border-r border-[#D0D0D0]">IGST@5%</td>
                        <td className="p-1 text-right">₹ 153.66</td>
                      </tr>
                      <tr className="border-b border-[#D0D0D0]">
                        <td className="p-1 border-r border-[#D0D0D0]">IGST@12%</td>
                        <td className="p-1 text-right">₹ 10,530.00</td>
                      </tr>
                      <tr className="border-b border-[#D0D0D0]">
                        <td className="p-1 border-r border-[#D0D0D0]">Ad. CESS</td>
                        <td className="p-1 text-right">₹ 61.50</td>
                      </tr>
                    </>
                  )}
                  <tr className="border-b border-[#D0D0D0]">
                    <td className="p-1 border-r border-[#D0D0D0]">Shipping</td>
                    <td className="p-1 text-right">₹ 250.00</td>
                  </tr>
                  <tr className="border-b border-[#D0D0D0]">
                    <td className="p-1 border-r border-[#D0D0D0]">Round off</td>
                    <td className="p-1 text-right">₹ 0.11</td>
                  </tr>
                  <tr className="text-white font-bold border-b border-[#D0D0D0]" style={{ backgroundColor: s.primaryColor || '#E61C35',  }}>
                    <td className="p-1 border-r border-[#D0D0D0]">Total</td>
                    <td className="p-1 text-right">₹ 1,02,452.00</td>
                  </tr>
                  <tr className="border-b border-[#D0D0D0]">
                    <td className="p-1 border-r border-[#D0D0D0]">Received</td>
                    <td className="p-1 text-right">₹ 50,000.00</td>
                  </tr>
                  <tr className="border-b border-[#D0D0D0]">
                    <td className="p-1 border-r border-[#D0D0D0]">Balance</td>
                    <td className="p-1 text-right">₹ 52,452.00</td>
                  </tr>
                  <tr className="text-white font-bold border-b border-[#D0D0D0]" style={{ backgroundColor: s.primaryColor || '#E61C35',  }}>
                    <td className="p-1 border-r border-[#D0D0D0]">You Saved</td>
                    <td className="p-1 text-right">₹ 30.32.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    );
  }

  if (s.selectedLayout === 'GST Theme 3' || s.selectedLayout === 'gst3') {
    return (
      <div
        className="bg-white shadow-xl mx-auto"
        style={{
          marginTop: s.extraSpaceTop ? `${s.extraSpaceTop}px` : 0,
          width: 480,
          fontFamily: "'Poppins', 'Roboto', sans-serif",
          color: '#000000',
          padding: '20px',
          boxSizing: 'border-box',
          fontSize: '9px',
          lineHeight: '1.4',
        }}
      >
        {/* Title above box */}
        <div className="text-center text-sm font-bold text-black mb-2">
          {(s.transactionNames && s.transactionNames['Sale']) || 'Sale'}
        </div>

        {/* Outer border wrapper */}
        <div className="border border-[#BDBDBD] flex flex-col" style={{ minHeight: '600px' }}>
          
          {/* Header */}
          <div className="flex justify-between items-start p-2 border-b border-[#BDBDBD]">
            <div className="w-[80px] h-[60px] bg-gray-200 text-gray-400 flex items-center justify-center text-[9px]">
              {s.printLogo && s.logoUrl ? <img src={s.logoUrl} className="w-full h-full object-contain" alt="logo" /> : 'Image'}
            </div>
            <div className="text-right">
              <div className="font-bold text-[14px] text-gray-900">{s.companyName || 'My Company'}</div>
              <div className="text-gray-700 mt-1">Ph. no.: {s.phone || '9913039185'}</div>
            </div>
          </div>

          {/* 3 Column Info Header */}
          <div className="grid grid-cols-3  text-white font-bold border-b border-[#BDBDBD]" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>
            <div className="p-1 border-r border-[#BDBDBD]">Bill To:</div>
            <div className="p-1 border-r border-[#BDBDBD]">Shipping To</div>
            <div className="p-1 text-right">Invoice Details</div>
          </div>
          <div className="grid grid-cols-3 border-b border-[#BDBDBD]">
            <div className="p-2 border-r border-[#BDBDBD]">
              <div className="font-bold text-gray-900 mb-0.5">Classic enterprises</div>
              <div className="text-gray-600 leading-tight">Plot No. 1, Shop No. 8, Koramangala, Banglore, 560034</div>
              <div className="text-gray-600 mt-1">Contact No.: 8888888888</div>
            </div>
            <div className="p-2 border-r border-[#BDBDBD]">
              <div className="text-gray-600 leading-tight">Mehta Textiles, Marathalli Road, Banglore, Karnataka, 560034</div>
            </div>
            <div className="p-2 text-right">
              <div className="text-gray-700 mb-0.5">Invoice No.: Inv. 101</div>
              <div className="text-gray-700 mb-0.5">Date: 02-07-2019</div>
              <div className="text-gray-700 mb-0.5">Time: 12:30 PM</div>
              <div className="text-gray-700">Due Date: 17-07-2019</div>
            </div>
          </div>

          {/* Item Table */}
          <div className="flex-1 flex flex-col">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-white font-bold" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>
                  {s.showSNo !== false && <th className="p-1 text-center border-r border-[#BDBDBD] w-[15px]">#</th>}
                  {s.showDescription !== false && <th className="p-1 border-r border-[#BDBDBD]">Item name</th>}
                  {s.showHSN !== false && <th className="p-1 text-center border-r border-[#BDBDBD]">HSC/SAC</th>}
                  {s.showQuantity !== false && <th className="p-1 text-center border-r border-[#BDBDBD]">Quantity</th>}
                  {s.showRate !== false && <th className="p-1 text-right border-r border-[#BDBDBD]">Price/unit</th>}
                  {s.showDiscount !== false && <th className="p-1 text-right border-r border-[#BDBDBD]">Discount</th>}
                  {s.showTax !== false && <th className="p-1 text-right border-r border-[#BDBDBD]">GST</th>}
                  <th className="p-1 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white border-b border-[#BDBDBD]">
                  {s.showSNo !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">1</td>}
                  {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#BDBDBD]">ITEM 1</td>}
                  {s.showHSN !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">1234</td>}
                  {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">1+1</td>}
                  {s.showRate !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 10.00</td>}
                  {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 0.10 (1%)</td>}
                  {s.showTax !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 0.50 (5%)</td>}
                  <td className="p-1 text-right font-bold">₹ 10.40</td>
                </tr>
                <tr className="bg-white border-b border-[#BDBDBD]">
                  {s.showSNo !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">2</td>}
                  {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#BDBDBD]">ITEM 2</td>}
                  {s.showHSN !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">6325</td>}
                  {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">1</td>}
                  {s.showRate !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 30.00</td>}
                  {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 0.00 (0%)</td>}
                  {s.showTax !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 5.40 (18%)</td>}
                  <td className="p-1 text-right font-bold">₹ 35.40</td>
                </tr>
                {/* Total Row */}
                <tr className="font-bold border-b border-[#BDBDBD] bg-white">
                  <td colSpan={1 + (s.showSNo !== false ? 1 : 0) + (s.showDescription !== false ? 1 : 0) + (s.showHSN !== false ? 1 : 0) - 1} className="p-1 border-r border-[#BDBDBD]">Total</td>
                  {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">2 + 1</td>}
                  {s.showRate !== false && <td className="p-1 border-r border-[#BDBDBD]"></td>}
                  {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 0.10</td>}
                  {s.showTax !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 5.90</td>}
                  <td className="p-1 text-right">₹ 45.80</td>
                </tr>
              </tbody>
            </table>

            {/* Sub-Tables (Tax & Amounts) */}
            <div className="flex border-b border-[#BDBDBD]">
              {/* Left Tax Table */}
              <div className="w-[50%] border-r border-[#BDBDBD] flex flex-col">
                <div className="grid grid-cols-4  text-white font-bold p-1" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>
                  <div>Tax type</div>
                  <div className="text-right">Taxable amount</div>
                  <div className="text-right">Rate</div>
                  <div className="text-right">Tax amount</div>
                </div>
                {s.taxDetails !== false && (
                  <>
                    <div className="p-1 grid grid-cols-4 mt-1">
                      <div>SGST</div><div className="text-right">₹ 50.20</div><div className="text-right">2.5%</div><div className="text-right">₹ 1.26</div>
                    </div>
                    <div className="p-1 grid grid-cols-4">
                      <div>CGST</div><div className="text-right">₹ 50.20</div><div className="text-right">2.5%</div><div className="text-right">₹ 1.26</div>
                    </div>
                    <div className="p-1 grid grid-cols-4">
                      <div>SGST</div><div className="text-right">₹ 30.00</div><div className="text-right">9%</div><div className="text-right">₹ 2.70</div>
                    </div>
                    <div className="p-1 grid grid-cols-4">
                      <div>CGST</div><div className="text-right">₹ 30.00</div><div className="text-right">9%</div><div className="text-right">₹ 2.70</div>
                    </div>
                  </>
                )}
              </div>
              {/* Right Amounts Table */}
              <div className="w-[50%] flex flex-col">
                <div className="text-white font-bold p-1" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>Amounts</div>
                <div className="flex justify-between p-1"><span>Sub Total</span><span>₹ 45.80</span></div>
                <div className="flex justify-between p-1"><span>Discount (12%)</span><span>₹ 5.50</span></div>
                <div className="flex justify-between p-1 border-b border-[#BDBDBD]"><span>Tax (5%)</span><span>₹ 2.02</span></div>
                <div className="flex justify-between p-1 font-bold"><span>Total</span><span>₹ 42.32</span></div>
                <div className="flex justify-between p-1"><span>Received</span><span>₹ 12.000</span></div>
                <div className="flex justify-between p-1 border-b border-[#BDBDBD]"><span>Balance</span><span>₹ 30.32</span></div>
                <div className="flex justify-between p-1 font-bold"><span>You Saved</span><span>₹ 30.32</span></div>
              </div>
            </div>

            {/* Invoice Amount In Words */}
            <div className="grid grid-cols-2 border-b border-[#BDBDBD]">
              <div className="border-r border-[#BDBDBD]">
                <div className="text-white font-bold p-1 text-center border-b border-[#BDBDBD]" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>Invoice Amount In Words</div>
                <div className="p-2 text-center text-gray-700 h-full">Forty Two Rupees and Thirty Two Paisa only</div>
              </div>
              <div>
                <div className="text-white font-bold p-1 text-center border-b border-[#BDBDBD]" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>Description</div>
                <div className="p-2 text-center text-gray-700 h-full">Sale Description</div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex mt-auto text-[8px]">
              <div className="w-[33.33%] border-r border-[#BDBDBD] flex flex-col">
                <div className="text-white font-bold p-1" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>Bank Details</div>
                {s.printBankDetails ? (
                  <>
                    <div className="p-2 flex gap-2">
                      {s.bankQrCodeUrl ? (
                        <div className="w-[40px] h-[40px] bg-white border border-gray-300 p-0.5 rounded">
                          <img src={s.bankQrCodeUrl} className="w-full h-full object-contain" alt="QR" />
                        </div>
                      ) : <div className="w-[40px] h-[40px]" />}
                      <div className="flex flex-col gap-0.5 justify-center">
                        <div>Bank Name: {s.bankName || '123123123'}</div>
                        <div>Bank Account No.: {s.bankAccountNumber || '12312312312'}</div>
                        <div>Bank IFSC code: {s.bankIfscCode || '123123123'}</div>
                      </div>
                    </div>
                    {s.bankQrCodeUrl && (
                      <div className="px-2 pb-2 text-[6px] font-bold text-emerald-600"><span className="border border-emerald-600 px-1 py-0.5 rounded">UPI PAY NOW</span></div>
                    )}
                  </>
                ) : <div />}
              </div>
              <div className="w-[33.33%] border-r border-[#BDBDBD] flex flex-col">
                <div className="text-white font-bold p-1" style={{ backgroundColor: s.primaryColor || '#0C7DA8',  }}>Terms and conditions</div>
                <div className="p-2 text-gray-700">{s.invoiceNotes || 'Thanks for doing business with us!'}</div>
              </div>
              <div className="w-[33.33%] flex flex-col items-center justify-center p-2">
                <div>For : {s.companyName || 'My Company'}</div>
                {s.printSignature !== false ? (
                  s.signatureUrl ? <img src={s.signatureUrl} alt="Sign" className="w-[70px] h-[35px] object-contain my-2 mx-auto" /> : <div className="w-[70px] h-[35px] bg-gray-200 flex items-center justify-center text-gray-500 my-2 mx-auto">Sign</div>
                ) : <div className="h-[35px] my-2"></div>}
                <div className="font-bold">{s.signatureText || 'Authorized Signatory'}</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  if (s.selectedLayout === 'GST Theme 2' || s.selectedLayout === 'gst2') {
    return (
      <div
        className="bg-white shadow-xl mx-auto"
        style={{
          marginTop: s.extraSpaceTop ? `${s.extraSpaceTop}px` : 0,
          width: 480,
          fontFamily: "'Poppins', 'Roboto', sans-serif",
          color: '#000000',
          padding: '20px',
          boxSizing: 'border-box',
          fontSize: '9px',
          lineHeight: '1.4',
        }}
      >
        {/* Title above box */}
        <div className="text-center text-sm font-bold text-black mb-2">
          {(s.transactionNames && s.transactionNames['Sale']) || 'Sale'}
        </div>

        {/* Outer border wrapper */}
        <div className="border border-[#BDBDBD] flex flex-col" style={{ minHeight: '600px' }}>
          
          {/* Header */}
          <div className="flex justify-between items-start p-2 border-b border-[#BDBDBD]">
            <div className="w-[80px] h-[60px] bg-gray-200 text-gray-400 flex items-center justify-center text-[9px]">
              {s.printLogo && s.logoUrl ? <img src={s.logoUrl} className="w-full h-full object-contain" alt="logo" /> : 'Image'}
            </div>
            <div className="text-right">
              <div className="font-bold text-[14px] text-gray-900">{s.companyName || 'My Company'}</div>
              <div className="text-gray-700 mt-1">Ph. no.: {s.phone || '9913039185'}</div>
            </div>
          </div>

          {/* 3 Column Info Header */}
          <div className="grid grid-cols-3  text-white font-bold border-b border-[#BDBDBD]" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>
            <div className="p-1 border-r border-[#BDBDBD]">Bill To:</div>
            <div className="p-1 border-r border-[#BDBDBD]">Shipping To</div>
            <div className="p-1 text-right">Invoice Details</div>
          </div>
          <div className="grid grid-cols-3 border-b border-[#BDBDBD]">
            <div className="p-2 border-r border-[#BDBDBD]">
              <div className="font-bold text-gray-900 mb-0.5">Classic enterprises</div>
              <div className="text-gray-600 leading-tight">Plot No. 1, Shop No. 8, Koramangala, Banglore, 560034</div>
              <div className="text-gray-600 mt-1">Contact No.: 8888888888</div>
            </div>
            <div className="p-2 border-r border-[#BDBDBD]">
              <div className="text-gray-600 leading-tight">Mehta Textiles, Marathalli Road, Banglore, Karnataka, 560034</div>
            </div>
            <div className="p-2 text-right">
              <div className="text-gray-700 mb-0.5">Invoice No.: Inv. 101</div>
              <div className="text-gray-700 mb-0.5">Date: 02-07-2019</div>
              <div className="text-gray-700 mb-0.5">Time: 12:30 PM</div>
              <div className="text-gray-700">Due Date: 17-07-2019</div>
            </div>
          </div>

          {/* Item Table */}
          <div className="flex-1 flex flex-col">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-white font-bold" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>
                  {s.showSNo !== false && <th className="p-1 text-center border-r border-[#BDBDBD] w-[15px]">#</th>}
                  {s.showDescription !== false && <th className="p-1 border-r border-[#BDBDBD]">Item name</th>}
                  {s.showHSN !== false && <th className="p-1 text-center border-r border-[#BDBDBD]">HSC/SAC</th>}
                  {s.showQuantity !== false && <th className="p-1 text-center border-r border-[#BDBDBD]">Quantity</th>}
                  {s.showRate !== false && <th className="p-1 text-right border-r border-[#BDBDBD]">Price/unit</th>}
                  {s.showDiscount !== false && <th className="p-1 text-right border-r border-[#BDBDBD]">Discount</th>}
                  {s.showTax !== false && <th className="p-1 text-right border-r border-[#BDBDBD]">CGST</th>}
                  {s.showTax !== false && <th className="p-1 text-right border-r border-[#BDBDBD]">SGST</th>}
                  <th className="p-1 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white border-b border-[#BDBDBD]">
                  {s.showSNo !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">1</td>}
                  {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#BDBDBD]">ITEM 1</td>}
                  {s.showHSN !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">1234</td>}
                  {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">1+1</td>}
                  {s.showRate !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 10.00</td>}
                  {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 0.10 (1%)</td>}
                  {s.showTax !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 0.25 (2.5%)</td>}
                  {s.showTax !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 0.25 (2.5%)</td>}
                  <td className="p-1 text-right font-bold">₹ 10.40</td>
                </tr>
                <tr className="bg-white border-b border-[#BDBDBD]">
                  {s.showSNo !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">2</td>}
                  {s.showDescription !== false && <td className="p-1 font-bold border-r border-[#BDBDBD]">ITEM 2</td>}
                  {s.showHSN !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">6325</td>}
                  {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">1</td>}
                  {s.showRate !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 30.00</td>}
                  {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 0.00 (0%)</td>}
                  {s.showTax !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 2.70 (9%)</td>}
                  {s.showTax !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 2.70 (9%)</td>}
                  <td className="p-1 text-right font-bold">₹ 35.40</td>
                </tr>
                {/* Total Row */}
                <tr className="font-bold border-b border-[#BDBDBD] bg-white">
                  <td colSpan={1 + (s.showSNo !== false ? 1 : 0) + (s.showDescription !== false ? 1 : 0) + (s.showHSN !== false ? 1 : 0) - 1} className="p-1 border-r border-[#BDBDBD]">Total</td>
                  {s.showQuantity !== false && <td className="p-1 text-center border-r border-[#BDBDBD]">2 + 1</td>}
                  {s.showRate !== false && <td className="p-1 border-r border-[#BDBDBD]"></td>}
                  {s.showDiscount !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 0.10</td>}
                  {s.showTax !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 2.95</td>}
                  {s.showTax !== false && <td className="p-1 text-right border-r border-[#BDBDBD]">₹ 2.95</td>}
                  <td className="p-1 text-right">₹ 45.80</td>
                </tr>
              </tbody>
            </table>

            {/* Sub-Tables (Tax & Amounts) */}
            <div className="flex border-b border-[#BDBDBD]">
              {/* Left Tax Table */}
              <div className="w-[50%] border-r border-[#BDBDBD] flex flex-col">
                <div className="grid grid-cols-4  text-white font-bold p-1" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>
                  <div>Tax type</div>
                  <div className="text-right">Taxable amount</div>
                  <div className="text-right">Rate</div>
                  <div className="text-right">Tax amount</div>
                </div>
                {s.taxDetails !== false && (
                  <>
                    <div className="p-1 grid grid-cols-4 mt-1">
                      <div>SGST</div><div className="text-right">₹ 50.20</div><div className="text-right">2.5%</div><div className="text-right">₹ 1.26</div>
                    </div>
                    <div className="p-1 grid grid-cols-4">
                      <div>CGST</div><div className="text-right">₹ 50.20</div><div className="text-right">2.5%</div><div className="text-right">₹ 1.26</div>
                    </div>
                    <div className="p-1 grid grid-cols-4">
                      <div>SGST</div><div className="text-right">₹ 30.00</div><div className="text-right">9%</div><div className="text-right">₹ 2.70</div>
                    </div>
                    <div className="p-1 grid grid-cols-4">
                      <div>CGST</div><div className="text-right">₹ 30.00</div><div className="text-right">9%</div><div className="text-right">₹ 2.70</div>
                    </div>
                  </>
                )}
              </div>
              {/* Right Amounts Table */}
              <div className="w-[50%] flex flex-col">
                <div className="text-white font-bold p-1" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>Amounts</div>
                <div className="flex justify-between p-1"><span>Sub Total</span><span>₹ 45.80</span></div>
                <div className="flex justify-between p-1"><span>Discount (12%)</span><span>₹ 5.50</span></div>
                <div className="flex justify-between p-1 border-b border-[#BDBDBD]"><span>Tax (5%)</span><span>₹ 2.02</span></div>
                <div className="flex justify-between p-1 font-bold"><span>Total</span><span>₹ 42.32</span></div>
                <div className="flex justify-between p-1"><span>Received</span><span>₹ 12.000</span></div>
                <div className="flex justify-between p-1 border-b border-[#BDBDBD]"><span>Balance</span><span>₹ 30.32</span></div>
                <div className="flex justify-between p-1 font-bold"><span>You Saved</span><span>₹ 30.32</span></div>
              </div>
            </div>

            {/* Invoice Amount In Words */}
            <div className="grid grid-cols-2 border-b border-[#BDBDBD]">
              <div className="border-r border-[#BDBDBD]">
                <div className="text-white font-bold p-1 text-center border-b border-[#BDBDBD]" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>Invoice Amount In Words</div>
                <div className="p-2 text-center text-gray-700 h-full">Forty Two Rupees and Thirty Two Paisa only</div>
              </div>
              <div>
                <div className="text-white font-bold p-1 text-center border-b border-[#BDBDBD]" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>Description</div>
                <div className="p-2 text-center text-gray-700 h-full">Sale Description</div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex mt-auto text-[8px]">
              <div className="w-[33.33%] border-r border-[#BDBDBD] flex flex-col">
                <div className="text-white font-bold p-1" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>Bank Details</div>
                {s.printBankDetails ? (
                  <>
                    <div className="p-2 flex gap-2">
                      {s.bankQrCodeUrl ? (
                        <div className="w-[40px] h-[40px] bg-white border border-gray-300 p-0.5 rounded">
                          <img src={s.bankQrCodeUrl} className="w-full h-full object-contain" alt="QR" />
                        </div>
                      ) : <div className="w-[40px] h-[40px]" />}
                      <div className="flex flex-col gap-0.5 justify-center">
                        <div>Bank Name: {s.bankName || '123123123'}</div>
                        <div>Bank Account No.: {s.bankAccountNumber || '12312312312'}</div>
                        <div>Bank IFSC code: {s.bankIfscCode || '123123123'}</div>
                      </div>
                    </div>
                    {s.bankQrCodeUrl && (
                      <div className="px-2 pb-2 text-[6px] font-bold text-emerald-600"><span className="border border-emerald-600 px-1 py-0.5 rounded">UPI PAY NOW</span></div>
                    )}
                  </>
                ) : <div />}
              </div>
              <div className="w-[33.33%] border-r border-[#BDBDBD] flex flex-col">
                <div className="text-white font-bold p-1" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>Terms and conditions</div>
                <div className="p-2 text-gray-700">{s.invoiceNotes || 'Thanks for doing business with us!'}</div>
              </div>
              <div className="w-[33.33%] flex flex-col items-center justify-center p-2">
                <div>For : {s.companyName || 'My Company'}</div>
                {s.printSignature !== false ? (
                  s.signatureUrl ? <img src={s.signatureUrl} alt="Sign" className="w-[70px] h-[35px] object-contain my-2 mx-auto" /> : <div className="w-[70px] h-[35px] bg-gray-200 flex items-center justify-center text-gray-500 my-2 mx-auto">Sign</div>
                ) : <div className="h-[35px] my-2"></div>}
                <div className="font-bold">{s.signatureText || 'Authorized Signatory'}</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  if (s.selectedLayout === 'GST Theme 1' || s.selectedLayout === 'gst1') {
    const primaryPurple = '#8D84E8';
    return (
      <div
        className="bg-white shadow-xl mx-auto rounded"
        style={{
          marginTop: s.extraSpaceTop ? `${s.extraSpaceTop}px` : 0,
          width: 480,
          fontFamily: "'Poppins', 'Roboto', sans-serif",
          color: '#000000',
          padding: '20px',
          boxSizing: 'border-box',
          fontSize: '10px',
          lineHeight: '1.4',
        }}
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-2">
          <div>
            <div className="font-bold text-sm text-gray-900">{s.companyName || 'My Company'}</div>
            <div className="text-[10px] text-gray-700 mt-0.5">Ph. no.: {s.phone || '9913039185'}</div>
          </div>
          <div>
            {s.printLogo && s.logoUrl ? (
              <img src={s.logoUrl} className="w-[50px] h-[50px] object-contain" alt="logo" />
            ) : (
              <div className="w-[50px] h-[50px] bg-gray-200 text-gray-400 flex items-center justify-center text-[9px] rounded">Image</div>
            )}
          </div>
        </div>

        {/* Thin Purple Divider */}
        <div className="h-[1px]  my-2" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }} />

        {/* Title */}
        <div className="text-center text-xl font-bold  mb-3" style={{ color: s.primaryColor || '#8D84E8',  }}>
          {(s.transactionNames && s.transactionNames['Sale']) || 'Sale'}
        </div>

        {/* 3 Column Customer Info Section */}
        <div className="grid grid-cols-3 gap-2 mb-4 text-[9px]">
          <div>
            <div className="font-bold text-[10px] mb-1">Bill To:</div>
            <div className="font-bold text-gray-900">Classic enterprises</div>
            <div className="text-gray-600 leading-tight">Plot No. 1, Shop No. 8, Koramangala, Banglore, 560034</div>
            <div className="text-gray-600 mt-1">Contact No.: 8888888888</div>
          </div>
          <div>
            <div className="font-bold text-[10px] mb-1">Shipping To</div>
            <div className="text-gray-600 leading-tight">Mehta Textiles, Marathalli Road, Banglore, Karnataka, 560034</div>
          </div>
          <div className="text-right">
            <div className="font-bold text-[10px] mb-1">Invoice Details</div>
            <div className="text-gray-700">Invoice No.: <span className="font-medium">Inv. 101</span></div>
            <div className="text-gray-700">Date: 02-07-2019</div>
            <div className="text-gray-700">Time: 12:30 PM</div>
            <div className="text-gray-700">Due Date: 17-07-2019</div>
          </div>
        </div>

        {/* Table */}
        <div className="border border-gray-200 rounded overflow-hidden mb-4">
          <table className="w-full text-left text-[9px] border-collapse">
            <thead>
              <tr className="text-white font-bold" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>
                {s.showSNo !== false && <th className="p-1 text-center w-[18px]">#</th>}
                {s.showDescription !== false && <th className="p-1">Item name</th>}
                {s.showHSN !== false && <th className="p-1 text-center">HSC/SAC</th>}
                {s.showQuantity !== false && <th className="p-1 text-center">Quantity</th>}
                {s.showRate !== false && <th className="p-1 text-right">Price/unit</th>}
                {s.showDiscount !== false && <th className="p-1 text-right">Discount</th>}
                {s.showTax !== false && <th className="p-1 text-right">GST</th>}
                <th className="p-1 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b border-gray-100">
                {s.showSNo !== false && <td className="p-1 text-center">1</td>}
                {s.showDescription !== false && <td className="p-1 font-bold">ITEM 1</td>}
                {s.showHSN !== false && <td className="p-1 text-center">1234</td>}
                {s.showQuantity !== false && <td className="p-1 text-center">1+1</td>}
                {s.showRate !== false && <td className="p-1 text-right">₹ 10.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right">₹ 0.10 (1%)</td>}
                {s.showTax !== false && <td className="p-1 text-right">₹ 0.50 (5%)</td>}
                <td className="p-1 text-right font-bold">₹ 10.40</td>
              </tr>
              <tr className="bg-[#F8FAFC] border-b border-gray-100">
                {s.showSNo !== false && <td className="p-1 text-center">2</td>}
                {s.showDescription !== false && <td className="p-1 font-bold">ITEM 2</td>}
                {s.showHSN !== false && <td className="p-1 text-center">6325</td>}
                {s.showQuantity !== false && <td className="p-1 text-center">1</td>}
                {s.showRate !== false && <td className="p-1 text-right">₹ 30.00</td>}
                {s.showDiscount !== false && <td className="p-1 text-right">₹ 0.00 (0%)</td>}
                {s.showTax !== false && <td className="p-1 text-right">₹ 5.40 (18%)</td>}
                <td className="p-1 text-right font-bold">₹ 35.40</td>
              </tr>
              <tr className="font-bold border-t border-b border-gray-300 bg-white">
                {s.showSNo !== false && <td className="p-1"></td>}
                {s.showDescription !== false && <td className="p-1">Total</td>}
                {s.showHSN !== false && <td className="p-1"></td>}
                {s.showQuantity !== false && <td className="p-1 text-center">2 + 1</td>}
                {s.showRate !== false && <td className="p-1"></td>}
                {s.showDiscount !== false && <td className="p-1 text-right">₹ 0.10</td>}
                {s.showTax !== false && <td className="p-1 text-right">₹ 5.90</td>}
                <td className="p-1 text-right">₹ 45.80</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Bottom Section */}
        <div className="flex justify-between gap-4 mb-4 text-[9px]">
          <div className="w-[50%]">
            <div className="font-bold mb-0.5">Description</div>
            <div className="text-gray-600 mb-2">Sale Description</div>

            <div className="font-bold uppercase mb-0.5">Invoice Amount in Words</div>
            <div className="text-gray-600 mb-2">Forty Two Rupees and Thirty Two Paisa only</div>

            <div className="text-gray-700 mb-2">Due Date: 17-07-2019</div>

            <div className="font-bold uppercase mb-0.5">Terms and Conditions</div>
            <div className="text-gray-600">{s.invoiceNotes || 'Thanks for doing business with us!'}</div>
          </div>

          <div className="w-[45%] text-[9px]">
            <div className="flex justify-between py-0.5"><span>Sub Total</span><span>₹ 40.000</span></div>
            <div className="flex justify-between py-0.5"><span>Discount</span><span>₹ 0.100</span></div>
            {s.taxDetails !== false && (
              <>
                <div className="flex justify-between py-0.5"><span>SGST@2.5%</span><span>₹ 0.25</span></div>
                <div className="flex justify-between py-0.5"><span>CGST@2.5%</span><span>₹ 0.25</span></div>
                <div className="flex justify-between py-0.5"><span>SGST@9%</span><span>₹ 2.70</span></div>
                <div className="flex justify-between py-0.5"><span>CGST@9%</span><span>₹ 2.70</span></div>
              </>
            )}
            <div className="flex justify-between py-0.5"><span>Discount (12%)</span><span>₹ 5.50</span></div>
            <div className="flex justify-between py-[#3px] px-1.5  text-white font-bold my-1 rounded" style={{ backgroundColor: s.primaryColor || '#8D84E8',  }}>
              <span>Total</span><span>₹ 42.32</span>
            </div>
            <div className="flex justify-between py-0.5"><span>Received</span><span>₹ 12.000</span></div>
            <div className="flex justify-between py-0.5 border-b border-gray-200"><span>Balance</span><span>₹ 30.32</span></div>
            <div className="flex justify-between py-1 font-bold"><span>You Saved</span><span>₹ 42.32</span></div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto flex justify-between items-end pt-2 border-t border-gray-100 text-[8px]">
          {s.printBankDetails ? (
            <div className="flex gap-2 items-center">
              {s.bankQrCodeUrl && (
                <div className="text-center">
                  <div className="w-[40px] h-[40px] bg-white border border-gray-200 p-0.5 rounded">
                    <img src={s.bankQrCodeUrl} className="w-full h-full object-contain" alt="QR" />
                  </div>
                  <div className="text-[6px] font-bold text-emerald-600 border border-emerald-600 px-0.5 mt-0.5 rounded">UPI PAY NOW</div>
                </div>
              )}
              <div>
                <div className="font-bold">Pay To:</div>
                <div>Bank Name: {s.bankName || '123123123123'}</div>
                <div>Bank Account No.: {s.bankAccountNumber || '12312312312'}</div>
                <div>Bank IFSC code: {s.bankIfscCode || '123123123'}</div>
              </div>
            </div>
          ) : <div />}

          <div className="text-center">
            <div>For : {s.companyName || 'My Company'}</div>
            {s.printSignature !== false ? (
              s.signatureUrl ? <img src={s.signatureUrl} alt="Sign" className="w-[60px] h-[30px] object-contain my-1 mx-auto" /> : <div className="w-[60px] h-[30px] bg-gray-200 text-gray-400 flex items-center justify-center text-[7px] my-1 mx-auto rounded">Sign</div>
            ) : <div className="h-[30px] my-1"></div>}
            <div className="font-bold">{s.signatureText || 'Authorized Signatory'}</div>
          </div>
        </div>

      </div>
    );
  }

  if (s.selectedLayout === 'Landscape Theme 1') {
    const border = s.borderColor || '#334155';
    return (
      <div
        className="bg-white shadow-xl mx-auto"
        style={{
          marginTop: s.extraSpaceTop ? `${s.extraSpaceTop}px` : 0,
          width: 680,
          fontFamily: "'Segoe UI', Arial, sans-serif",
          color: '#000000',
          padding: '16px',
          boxSizing: 'border-box',
          fontSize: '9px',
          lineHeight: '1.3',
        }}
      >
        {/* Centered Title */}
        <div className="text-center font-bold text-xs uppercase mb-2 border py-1 bg-slate-50 text-slate-800" style={{ borderColor: border }}>
          {(s.transactionNames && s.transactionNames['Invoice']) || 'Tax Invoice'}
        </div>

        {/* Outer container */}
        <div className="border" style={{ borderColor: border }}>
          {/* Header */}
          <div className="flex border-b" style={{ borderColor: border }}>
            {/* Left side: Logo next to Company Name & Phone */}
            <div className="w-[60%] border-r p-2 flex items-center" style={{ borderColor: border }}>
              <div className="w-12 h-12 bg-slate-200 border flex items-center justify-center text-[8px] text-slate-500 mr-3 flex-shrink-0" style={{ borderColor: border }}>
                {s.printLogo && s.logoUrl ? (
                  <img src={s.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                ) : (
                  'Image'
                )}
              </div>
              <div>
                {s.printCompanyName && (
                  <div className="font-extrabold text-sm text-slate-900 leading-tight">
                    {s.companyName || 'My Company'}
                  </div>
                )}
                {s.printPhone && (
                  <div className="text-[9px] text-slate-700 mt-0.5 font-semibold">
                    Phone: {s.phone || '9913039185'}
                  </div>
                )}
              </div>
            </div>
            {/* Right side: Invoice Details */}
            <div className="w-[40%] p-2 space-y-0.5 bg-slate-50/50">
              <div className="font-bold text-[8.5px] text-slate-900 mb-0.5">Invoice Details:</div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
                <div><span className="font-semibold text-slate-600">Invoice No.:</span> <span className="font-bold text-slate-800">Inv. 101</span></div>
                <div><span className="font-semibold text-slate-600">Date:</span> 02-07-2019</div>
                <div><span className="font-semibold text-slate-600">Time:</span> 12:30 PM</div>
                <div><span className="font-semibold text-slate-600">Due Date:</span> 17-07-2019</div>
              </div>
            </div>
          </div>

          {/* Billing and shipping section */}
          <div className="flex border-b" style={{ borderColor: border }}>
            {/* Left column: Bill To */}
            <div className="w-1/2 border-r p-2" style={{ borderColor: border }}>
              <div className="font-bold text-[9px] text-slate-900 mb-0.5">Bill To:</div>
              <div className="font-bold text-slate-800">Classic enterprises</div>
              <div className="text-slate-750">Plot No. 1, Shop No. 8, Koramangala, Banglore, 560034</div>
              <div className="text-slate-600 mt-1"><span className="font-semibold">Contact No.:</span> 8888888888</div>
            </div>
            {/* Right column: Ship To */}
            <div className="w-1/2 p-2">
              <div className="font-bold text-[9px] text-slate-900 mb-0.5">Ship To:</div>
              <div className="text-slate-850 font-medium">Mehta Textiles, Marathalli Road, Banglore, Karnataka, 560034</div>
            </div>
          </div>

          {/* Item details table */}
          <table className="w-full border-collapse text-left text-[9px]" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr className="bg-slate-50 border-b text-slate-700 font-bold" style={{ borderColor: border }}>
                {s.showSNo !== false && <th className="border-r p-1 text-center w-6" style={{ borderColor: border }}>#</th>}
                {s.showDescription !== false && <th className="border-r p-1" style={{ borderColor: border }}>Item name</th>}
                {s.showHSN !== false && <th className="border-r p-1 text-center w-12" style={{ borderColor: border }}>HSC/SAC</th>}
                {s.showQuantity !== false && <th className="border-r p-1 text-center w-12" style={{ borderColor: border }}>Quantity</th>}
                {s.showRate !== false && <th className="border-r p-1 text-right w-14" style={{ borderColor: border }}>Price/unit</th>}
                {s.showDiscount !== false && <th className="border-r p-1 text-right w-16" style={{ borderColor: border }}>Discount</th>}
                {s.showTax !== false && <th className="border-r p-1 text-right w-16" style={{ borderColor: border }}>GST</th>}
                <th className="p-1 text-right w-14">Amount</th>
              </tr>
            </thead>
            <tbody>
              {/* Row 1 */}
              <tr className="border-b border-slate-200">
                {s.showSNo !== false && <td className="border-r p-1 text-center" style={{ borderColor: border }}>1</td>}
                {s.showDescription !== false && <td className="border-r p-1 font-semibold text-slate-850" style={{ borderColor: border }}>ITEM 1</td>}
                {s.showHSN !== false && <td className="border-r p-1 text-center text-slate-600 font-mono" style={{ borderColor: border }}>1234</td>}
                {s.showQuantity !== false && <td className="border-r p-1 text-center text-slate-800" style={{ borderColor: border }}>1 + 1</td>}
                {s.showRate !== false && <td className="border-r p-1 text-right text-slate-700 font-mono" style={{ borderColor: border }}>10.00</td>}
                {s.showDiscount !== false && <td className="border-r p-1 text-right text-slate-600 font-mono" style={{ borderColor: border }}>0.10 (1%)</td>}
                {s.showTax !== false && <td className="border-r p-1 text-right text-slate-600 font-mono" style={{ borderColor: border }}>0.50 (5%)</td>}
                <td className="p-1 text-right font-bold text-slate-800 font-mono">10.40</td>
              </tr>
              {/* Row 2 */}
              <tr className="border-b bg-slate-50/30" style={{ borderColor: border }}>
                {s.showSNo !== false && <td className="border-r p-1 text-center" style={{ borderColor: border }}>2</td>}
                {s.showDescription !== false && <td className="border-r p-1 font-semibold text-slate-850" style={{ borderColor: border }}>ITEM 2</td>}
                {s.showHSN !== false && <td className="border-r p-1 text-center text-slate-600 font-mono" style={{ borderColor: border }}>6325</td>}
                {s.showQuantity !== false && <td className="border-r p-1 text-center text-slate-800" style={{ borderColor: border }}>1</td>}
                {s.showRate !== false && <td className="border-r p-1 text-right text-slate-700 font-mono" style={{ borderColor: border }}>30.00</td>}
                {s.showDiscount !== false && <td className="border-r p-1 text-right text-slate-600 font-mono" style={{ borderColor: border }}>0.00 (0%)</td>}
                {s.showTax !== false && <td className="border-r p-1 text-right text-slate-600 font-mono" style={{ borderColor: border }}>5.40 (18%)</td>}
                <td className="p-1 text-right font-bold text-slate-800 font-mono">35.40</td>
              </tr>
              {/* Total Row */}
              <tr className="bg-slate-50 font-bold border-b text-slate-800" style={{ borderColor: border }}>
                <td colSpan={1 + (s.showSNo !== false ? 1 : 0) + (s.showDescription !== false ? 1 : 0) + (s.showHSN !== false ? 1 : 0) - 1} className="border-r p-1 text-left" style={{ borderColor: border }}>TOTAL</td>
                {s.showQuantity !== false && <td className="border-r p-1 text-center" style={{ borderColor: border }}>2 + 1</td>}
                {s.showRate !== false && <td className="border-r p-1" style={{ borderColor: border }}></td>}
                {s.showDiscount !== false && <td className="border-r p-1 text-right font-mono" style={{ borderColor: border }}>0.10</td>}
                {s.showTax !== false && <td className="border-r p-1 text-right font-mono" style={{ borderColor: border }}>5.90</td>}
                <td className="p-1 text-right font-mono">45.80</td>
              </tr>
            </tbody>
          </table>

          {/* Summary bar */}
          <div className="border-b" style={{ borderColor: border }}>
            {/* Row 1 */}
            <div className="flex border-b bg-slate-50/50 text-[8.5px] font-bold text-slate-800" style={{ borderColor: border }}>
              <div className="w-[15%] border-r p-1" style={{ borderColor: border }}>Sub Total: 45.80</div>
              <div className="w-[20%] border-r p-1" style={{ borderColor: border }}>Discount (12%): 5.50</div>
              <div className="w-[15%] border-r p-1" style={{ borderColor: border }}>Tax (5%): 2.02</div>
              <div className="w-[15%] border-r p-1" style={{ borderColor: border }}>TCS (1%): 0.42</div>
              <div className="w-[35%] p-1">Total: ₹ 42.32 (Forty Two Rupees and Thirty Two Paisa only)</div>
            </div>
            {/* Row 2 */}
            <div className="flex bg-slate-50/20 text-[8.5px] font-bold text-slate-800">
              <div className="w-[25%] border-r p-1" style={{ borderColor: border }}>Received: 12.00</div>
              <div className="w-[25%] border-r p-1" style={{ borderColor: border }}>Balance: 30.32</div>
              <div className="w-[25%] border-r p-1" style={{ borderColor: border }}>Current Balance: 1,24,097.11</div>
              <div className="w-[25%] p-1 text-emerald-600">You Saved: 111.60</div>
            </div>
          </div>

          {/* Tax summary & bank details section */}
          <div className="flex border-b" style={{ borderColor: border }}>
            {/* Left side: Tax Summary table */}
            <div className="w-[65%] border-r p-1.5" style={{ borderColor: border }}>
              {s.taxDetails !== false && (
                <table className="w-full border-collapse text-[8px] text-center border" style={{ borderCollapse: 'collapse', borderColor: border }}>
                  <thead>
                    <tr className="bg-slate-50 font-bold text-slate-700">
                      <th className="border p-0.5" rowSpan="2" style={{ borderColor: border }}>HSN/ SAC</th>
                      <th className="border p-0.5" rowSpan="2" style={{ borderColor: border }}>Taxable amount(₹)</th>
                      <th className="border p-0.5" colSpan="2" style={{ borderColor: border }}>CGST</th>
                      <th className="border p-0.5" colSpan="2" style={{ borderColor: border }}>SGST</th>
                      <th className="border p-0.5" rowSpan="2" style={{ borderColor: border }}>Total Tax Amount(₹)</th>
                    </tr>
                    <tr className="bg-slate-50 font-bold text-slate-700">
                      <th className="border p-0.5" style={{ borderColor: border }}>Rate(%)</th>
                      <th className="border p-0.5" style={{ borderColor: border }}>Amount(₹)</th>
                      <th className="border p-0.5" style={{ borderColor: border }}>Rate(%)</th>
                      <th className="border p-0.5" style={{ borderColor: border }}>Amount(₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border" style={{ borderColor: border }}>
                      <td className="border p-0.5 font-mono" style={{ borderColor: border }}>1234</td>
                      <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>50.20</td>
                      <td className="border p-0.5">2.5%</td>
                      <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>1.26</td>
                      <td className="border p-0.5">2.5%</td>
                      <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>1.26</td>
                      <td className="border p-0.5 text-right font-mono font-bold" style={{ borderColor: border }}>2.52</td>
                    </tr>
                    <tr className="border" style={{ borderColor: border }}>
                      <td className="border p-0.5 font-mono" style={{ borderColor: border }}>6325</td>
                      <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>30.00</td>
                      <td className="border p-0.5">9.0%</td>
                      <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>2.70</td>
                      <td className="border p-0.5">9.0%</td>
                      <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>2.70</td>
                      <td className="border p-0.5 text-right font-mono font-bold" style={{ borderColor: border }}>5.40</td>
                    </tr>
                    <tr className="bg-slate-50 font-bold border" style={{ borderColor: border }}>
                      <td className="border p-0.5" style={{ borderColor: border }}>Total</td>
                      <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>80.20</td>
                      <td className="border p-0.5"></td>
                      <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>3.96</td>
                      <td className="border p-0.5"></td>
                      <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>3.96</td>
                      <td className="border p-0.5 text-right font-mono">9.92</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
            {/* Right side: Bank Details box */}
            <div className="w-[35%] p-1.5 space-y-1">
              <div className="font-bold text-[8.5px] uppercase text-slate-500 mb-0.5">Bank Details:</div>
              {s.printBankDetails ? (
                <div className="flex items-center gap-2">
                  {/* QR code */}
                  {s.bankQrCodeUrl && (
                    <div className="w-10 h-10 border border-slate-400 bg-white p-0.5 flex-shrink-0">
                      <img src={s.bankQrCodeUrl} className="w-full h-full object-contain" alt="QR" />
                    </div>
                  )}
                  <div className="text-[7.5px] text-slate-700 font-medium leading-tight">
                    <div>Bank: {s.bankName || '123123123123'}</div>
                    <div className="truncate">A/C: {s.bankAccountNumber || '12312312312'}</div>
                    <div>IFSC: {s.bankIfscCode || '123123123'}</div>
                  </div>
                </div>
              ) : <div />}
            </div>
          </div>

          {/* Footer Grid */}
          <div className="flex text-[8.5px]">
            {/* Left column: Description */}
            <div className="w-[35%] border-r p-1.5" style={{ borderColor: border }}>
              <div className="font-bold text-[8px] uppercase text-slate-500 mb-0.5">Description:</div>
              <div className="text-slate-800 font-semibold">Sale Description</div>
            </div>
            {/* Center column: Terms */}
            <div className="w-[35%] border-r p-1.5" style={{ borderColor: border }}>
              <div className="font-bold text-[8px] uppercase text-slate-500 mb-0.5">Terms & Conditions:</div>
              <div className="text-slate-650 leading-relaxed font-semibold">Thanks for doing business with us!</div>
            </div>
            {/* Right column: Signature */}
            <div className="w-[30%] p-1.5 flex flex-col justify-between h-20 bg-slate-50/30">
              <div className="font-bold text-[8px] text-right text-slate-700">For: {s.companyName || 'My Company'}</div>
              {s.printSignature !== false ? (
                <div className="flex justify-end pr-2">
                  {s.signatureUrl ? (
                    <img src={s.signatureUrl} alt="Sign" className="h-10 w-24 object-contain" />
                  ) : (
                    <div className="w-14 h-5 border border-dashed border-slate-300 bg-white/70 flex items-center justify-center text-[7.5px] text-slate-400 italic">
                      Sign
                    </div>
                  )}
                </div>
              ) : <div className="h-5"></div>}
              <div className="text-right font-bold text-[8px] text-slate-700">{s.signatureText || 'Authorized Signatory'}</div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  if (s.selectedLayout === 'Landscape Theme 2') {
    const border = s.borderColor || '#334155';
    return (
      <div
        className="bg-white shadow-xl mx-auto"
        style={{
          marginTop: s.extraSpaceTop ? `${s.extraSpaceTop}px` : 0,
          width: 680,
          fontFamily: "'Segoe UI', Arial, sans-serif",
          color: '#000000',
          padding: '12px',
          boxSizing: 'border-box',
          fontSize: '9px',
          lineHeight: '1.3',
        }}
      >
        {/* Centered Title */}
        <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '11px', textTransform: 'uppercase', border: `1px solid ${border}`, padding: '3px', background: '#f8fafc', marginBottom: '5px', letterSpacing: '0.04em' }}>
          {(s.transactionNames && s.transactionNames['Invoice']) || 'Tax Invoice'}
        </div>

        {/* Outer container */}
        <div style={{ border: `1px solid ${border}` }}>

          {/* Header */}
          <div style={{ display: 'flex', borderBottom: `1px solid ${border}` }}>
            {/* Logo + Company */}
            <div style={{ width: '60%', borderRight: `1px solid ${border}`, padding: '6px 8px', display: 'flex', alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, background: '#e2e8f0', border: `1px solid #94a3b8`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '7px', color: '#64748b', marginRight: 10, flexShrink: 0 }}>
                {s.printLogo && s.logoUrl ? <img src={s.logoUrl} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : 'Image'}
              </div>
              <div>
                {s.printCompanyName && <div style={{ fontWeight: 900, fontSize: '13px', color: '#0f172a', lineHeight: '1.2', marginBottom: 2 }}>{s.companyName || 'My Company'}</div>}
                {s.printPhone && <div style={{ fontWeight: 700, fontSize: '9px', color: '#334155' }}>Phone: {s.phone || '9913039185'}</div>}
              </div>
            </div>
            {/* Invoice details */}
            <div style={{ width: '40%', padding: '6px 8px', background: '#f8fafc' }}>
              <div style={{ fontWeight: 'bold', fontSize: '8.5px', color: '#0f172a', marginBottom: 3 }}>Invoice Details:</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px 6px', fontSize: '8px' }}>
                <span style={{ color: '#475569', fontWeight: 600 }}>Invoice No.:</span><span style={{ fontWeight: 700, color: '#0f172a' }}>Inv. 101</span>
                <span style={{ color: '#475569', fontWeight: 600 }}>Date:</span><span>02-07-2019</span>
                <span style={{ color: '#475569', fontWeight: 600 }}>Time:</span><span>12:30 PM</span>
                <span style={{ color: '#475569', fontWeight: 600 }}>Due Date:</span><span>17-07-2019</span>
              </div>
            </div>
          </div>

          {/* Bill To / Ship To */}
          <div style={{ display: 'flex', borderBottom: `1px solid ${border}` }}>
            <div style={{ width: '50%', borderRight: `1px solid ${border}`, padding: '5px 8px' }}>
              <div style={{ fontWeight: 'bold', fontSize: '8.5px', color: '#0f172a', marginBottom: 2 }}>Bill To:</div>
              <div style={{ fontWeight: 'bold', color: '#334155' }}>Classic enterprises</div>
              <div style={{ color: '#334155' }}>Plot No. 1, Shop No. 8, Koramangala, Banglore, 560034</div>
              <div style={{ marginTop: 2 }}><span style={{ fontWeight: 600 }}>Contact No.:</span> 8888888888</div>
            </div>
            <div style={{ width: '50%', padding: '5px 8px' }}>
              <div style={{ fontWeight: 'bold', fontSize: '8.5px', color: '#0f172a', marginBottom: 2 }}>Ship To:</div>
              <div style={{ fontWeight: 500, color: '#0f172a' }}>Mehta Textiles, Marathalli Road, Banglore, Karnataka, 560034</div>
            </div>
          </div>

          {/* Item table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '8.5px' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', borderBottom: `1px solid ${border}` }}>
                {s.showSNo !== false && <th style={{ textAlign: 'center', borderRight: `1px solid #94a3b8`, padding: '4px 5px', width: 20, fontWeight: 700, color: '#334155' }}>#</th>}
                {s.showDescription !== false && <th style={{ textAlign: 'left', borderRight: `1px solid #94a3b8`, padding: '4px 5px', fontWeight: 700, color: '#334155' }}>Item name</th>}
                {s.showHSN !== false && <th style={{ textAlign: 'center', borderRight: `1px solid #94a3b8`, padding: '4px 5px', width: 48, fontWeight: 700, color: '#334155' }}>HSC/SAC</th>}
                {s.showQuantity !== false && <th style={{ textAlign: 'center', borderRight: `1px solid #94a3b8`, padding: '4px 5px', width: 48, fontWeight: 700, color: '#334155' }}>Quantity</th>}
                {s.showRate !== false && <th style={{ textAlign: 'right', borderRight: `1px solid #94a3b8`, padding: '4px 5px', width: 58, fontWeight: 700, color: '#334155' }}>Price/unit</th>}
                {s.showDiscount !== false && <th style={{ textAlign: 'right', borderRight: `1px solid #94a3b8`, padding: '4px 5px', width: 64, fontWeight: 700, color: '#334155' }}>Discount</th>}
                {s.showTax !== false && <th style={{ textAlign: 'right', borderRight: `1px solid #94a3b8`, padding: '4px 5px', width: 64, fontWeight: 700, color: '#334155' }}>GST</th>}
                <th style={{ textAlign: 'right', padding: '4px 5px', width: 56, fontWeight: 700, color: '#334155' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                {s.showSNo !== false && <td style={{ textAlign: 'center', borderRight: `1px solid #cbd5e1`, padding: '3px 5px' }}>1</td>}
                {s.showDescription !== false && <td style={{ borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontWeight: 600 }}>ITEM 1</td>}
                {s.showHSN !== false && <td style={{ textAlign: 'center', borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontFamily: 'monospace' }}>1234</td>}
                {s.showQuantity !== false && <td style={{ textAlign: 'center', borderRight: `1px solid #cbd5e1`, padding: '3px 5px' }}>1+1</td>}
                {s.showRate !== false && <td style={{ textAlign: 'right', borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontFamily: 'monospace' }}>10.00</td>}
                {s.showDiscount !== false && <td style={{ textAlign: 'right', borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontFamily: 'monospace' }}>0.10 (1%)</td>}
                {s.showTax !== false && <td style={{ textAlign: 'right', borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontFamily: 'monospace' }}>0.50 (5%)</td>}
                <td style={{ textAlign: 'right', padding: '3px 5px', fontFamily: 'monospace', fontWeight: 700 }}>10.40</td>
              </tr>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                {s.showSNo !== false && <td style={{ textAlign: 'center', borderRight: `1px solid #cbd5e1`, padding: '3px 5px' }}>2</td>}
                {s.showDescription !== false && <td style={{ borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontWeight: 600 }}>ITEM 2</td>}
                {s.showHSN !== false && <td style={{ textAlign: 'center', borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontFamily: 'monospace' }}>6325</td>}
                {s.showQuantity !== false && <td style={{ textAlign: 'center', borderRight: `1px solid #cbd5e1`, padding: '3px 5px' }}>1</td>}
                {s.showRate !== false && <td style={{ textAlign: 'right', borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontFamily: 'monospace' }}>30.00</td>}
                {s.showDiscount !== false && <td style={{ textAlign: 'right', borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontFamily: 'monospace' }}>0.00 (0%)</td>}
                {s.showTax !== false && <td style={{ textAlign: 'right', borderRight: `1px solid #cbd5e1`, padding: '3px 5px', fontFamily: 'monospace' }}>5.40 (18%)</td>}
                <td style={{ textAlign: 'right', padding: '3px 5px', fontFamily: 'monospace', fontWeight: 700 }}>35.40</td>
              </tr>
              <tr style={{ background: '#f1f5f9', fontWeight: 700, borderTop: `1px solid ${border}` }}>
                <td colSpan={1 + (s.showSNo !== false ? 1 : 0) + (s.showDescription !== false ? 1 : 0) + (s.showHSN !== false ? 1 : 0) - 1} style={{ borderRight: `1px solid #94a3b8`, padding: '3px 5px' }}>TOTAL</td>
                {s.showQuantity !== false && <td style={{ textAlign: 'center', borderRight: `1px solid #94a3b8`, padding: '3px 5px' }}>2+1</td>}
                {s.showRate !== false && <td style={{ borderRight: `1px solid #94a3b8`, padding: '3px 5px' }}></td>}
                {s.showDiscount !== false && <td style={{ textAlign: 'right', borderRight: `1px solid #94a3b8`, padding: '3px 5px', fontFamily: 'monospace' }}>0.10</td>}
                {s.showTax !== false && <td style={{ textAlign: 'right', borderRight: `1px solid #94a3b8`, padding: '3px 5px', fontFamily: 'monospace' }}>5.90</td>}
                <td style={{ textAlign: 'right', padding: '3px 5px', fontFamily: 'monospace' }}>45.80</td>
              </tr>
            </tbody>
          </table>

          {/* Tax summary + Totals panel */}
          <div style={{ display: 'flex', borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
            {/* Left: Tax Summary */}
            <div style={{ width: '58%', borderRight: `1px solid ${border}`, padding: '5px' }}>
              {s.taxDetails !== false && (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '7.5px', border: `1px solid #94a3b8` }}>
                  <thead>
                    <tr style={{ background: '#f1f5f9', fontWeight: 700, color: '#334155' }}>
                      <th style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }} rowSpan="2">HSN/ SAC</th>
                      <th style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }} rowSpan="2">Taxable amount(₹)</th>
                      <th style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }} colSpan="2">CGST</th>
                      <th style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }} colSpan="2">SGST</th>
                      <th style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }} rowSpan="2">Total Tax Amount(₹)</th>
                    </tr>
                    <tr style={{ background: '#f1f5f9', fontWeight: 700, color: '#334155' }}>
                      <th style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }}>Rate(%)</th>
                      <th style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }}>Amount(₹)</th>
                      <th style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }}>Rate(%)</th>
                      <th style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }}>Amount(₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'center' }}>1234</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>50.20</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', textAlign: 'center' }}>2.5%</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>1.26</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', textAlign: 'center' }}>2.5%</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>1.26</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right', fontWeight: 700 }}>2.52</td>
                    </tr>
                    <tr>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'center' }}>6325</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>30.00</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', textAlign: 'center' }}>9.0%</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>2.70</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', textAlign: 'center' }}>9.0%</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>2.70</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right', fontWeight: 700 }}>5.40</td>
                    </tr>
                    <tr style={{ background: '#f1f5f9', fontWeight: 700 }}>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', textAlign: 'right' }}>TOTAL</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>80.20</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }}></td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>3.96</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px' }}></td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>3.96</td>
                      <td style={{ border: `1px solid #94a3b8`, padding: '2px 3px', fontFamily: 'monospace', textAlign: 'right' }}>9.92</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>

            {/* Right: Totals panel */}
            <div style={{ width: '42%', padding: '5px 8px', fontSize: '8px' }}>
              {[
                ['Sub Total', ':', '45.80'],
                ['Discount (12%)', ':', '5.50'],
                ['Tax (5%)', ':', '2.02'],
                ['TCS (1%)', ':', '0.42'],
                ['Total', ':', '₹ 42.32', true],
              ].map(([label, colon, value, bold], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', borderBottom: '1px solid #e2e8f0', fontWeight: bold ? 800 : 600 }}>
                  <span style={{ color: '#334155' }}>{label}</span>
                  <span style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: '#94a3b8' }}>{colon}</span>
                    <span style={{ fontFamily: 'monospace', color: '#0f172a' }}>{value}</span>
                  </span>
                </div>
              ))}
              <div style={{ padding: '3px 0', borderBottom: '1px solid #e2e8f0' }}>
                <div style={{ fontWeight: 600, color: '#334155', marginBottom: 1 }}>Invoice Amount In Words :</div>
                <div style={{ color: '#1d4ed8', fontStyle: 'italic', fontWeight: 600, fontSize: '7.5px', lineHeight: '1.3' }}>Forty Two Rupees and Thirty Two Paisa only</div>
              </div>
              {[
                ['Received', ':', '12.00'],
                ['Balance', ':', '30.32'],
                ['You Saved', ':', '₹ 111.60', true, '#059669'],
              ].map(([label, colon, value, bold, color], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', borderBottom: '1px solid #e2e8f0', fontWeight: bold ? 800 : 600 }}>
                  <span style={{ color: '#334155' }}>{label}</span>
                  <span style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: '#94a3b8' }}>{colon}</span>
                    <span style={{ fontFamily: 'monospace', color: color || '#0f172a' }}>{value}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer — first row: Description | Terms */}
          <div style={{ display: 'flex', borderBottom: `1px solid ${border}` }}>
            <div style={{ width: '50%', borderRight: `1px solid ${border}`, padding: '5px 8px' }}>
              <div style={{ fontWeight: 700, fontSize: '8px', color: '#475569', textTransform: 'uppercase', marginBottom: 2 }}>Description:</div>
              <div style={{ fontWeight: 600, color: '#1d4ed8' }}>Sale Description</div>
            </div>
            <div style={{ width: '50%', padding: '5px 8px' }}>
              <div style={{ fontWeight: 700, fontSize: '8px', color: '#475569', textTransform: 'uppercase', marginBottom: 2 }}>Terms &amp; Conditions:</div>
              <div style={{ fontWeight: 600, color: '#1d4ed8' }}>Thanks for doing business with us!</div>
            </div>
          </div>

          {/* Footer — second row: Bank Details | For/Signature */}
          <div style={{ display: 'flex' }}>
            <div style={{ width: '50%', borderRight: `1px solid ${border}`, padding: '5px 8px' }}>
              <div style={{ fontWeight: 700, fontSize: '8px', color: '#475569', textTransform: 'uppercase', marginBottom: 3 }}>Bank Details:</div>
              {s.printBankDetails ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {s.bankQrCodeUrl && (
                    <div style={{ width: 36, height: 36, border: '1px solid #94a3b8', flexShrink: 0, padding: 1 }}>
                      <img src={s.bankQrCodeUrl} className="w-full h-full object-contain" alt="QR" />
                    </div>
                  )}
                  <div style={{ fontSize: '7.5px', lineHeight: 1.5, color: '#1d4ed8', fontWeight: 600 }}>
                    <div>Bank Name: {s.bankName || '123123123123'}</div>
                    <div>Bank Account No.: {s.bankAccountNumber || '12312312312'}</div>
                    <div>Bank IFSC code: {s.bankIfscCode || '123123123'}</div>
                  </div>
                </div>
              ) : <div />}
            </div>
            <div style={{ width: '50%', padding: '5px 8px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontWeight: 700, fontSize: '8px', color: '#475569', textTransform: 'uppercase', marginBottom: 2 }}>For: {s.companyName || 'My Company'}:</div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {s.printSignature !== false ? (
                  s.signatureUrl ? (
                    <img src={s.signatureUrl} alt="Sign" style={{ height: 25, maxWidth: 60, objectFit: 'contain' }} />
                  ) : (
                    <div style={{ width: 60, height: 22, border: '1px dashed #94a3b8', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '7px', color: '#94a3b8', fontStyle: 'italic' }}>
                      Sign
                    </div>
                  )
                ) : <div />}
              </div>
              <div style={{ textAlign: 'center', fontWeight: 700, fontSize: '8px', color: '#334155' }}>{s.signatureText || 'Authorized Signatory'}</div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  if (s.selectedLayout === 'Tally Theme' || !s.selectedLayout) {

    const pc = s.primaryColor || '#2563EB';
    const border = s.borderColor || '#334155';
    return (
      <div
        className="bg-white shadow-xl mx-auto"
        style={{
          marginTop: s.extraSpaceTop ? `${s.extraSpaceTop}px` : 0,
          width: 480,
          fontFamily: "'Segoe UI', Arial, sans-serif",
          color: '#000000',
          padding: '16px',
          boxSizing: 'border-box',
          fontSize: '9px',
          lineHeight: '1.3',
        }}
      >
        {/* Centered Title */}
        <div className="text-center font-bold text-xs uppercase mb-2 border py-1 bg-slate-50 text-slate-800" style={{ borderColor: border }}>
          {(s.transactionNames && s.transactionNames['Invoice']) || 'Tax Invoice'}
        </div>

        {/* Outer border container */}
        <div className="border" style={{ borderColor: border }}>
          {/* Header */}
          <div className="flex border-b p-2 items-center" style={{ borderColor: border }}>
            {/* Logo */}
            <div className="w-12 h-12 bg-slate-200 border flex items-center justify-center text-[8px] text-slate-500 mr-3 flex-shrink-0" style={{ borderColor: border }}>
              {s.printLogo && s.logoUrl ? (
                <img src={s.logoUrl} alt="Logo" className="w-full h-full object-contain" />
              ) : (
                'Image'
              )}
            </div>
            {/* Company Info */}
            <div>
              {s.printCompanyName && (
                <div className="font-extrabold text-sm text-slate-900 leading-tight">
                  {s.companyName || 'My Company'}
                </div>
              )}
              {s.printPhone && (
                <div className="text-[9px] text-slate-700 mt-0.5 font-semibold">
                  Phone: {s.phone || '9913039185'}
                </div>
              )}
            </div>
          </div>

          {/* Bill To & Invoice Details columns */}
          <div className="flex border-b" style={{ borderColor: border }}>
            {/* Bill To */}
            <div className="w-1/2 border-r p-2" style={{ borderColor: border }}>
              <div className="font-bold text-[9px] text-slate-900 mb-0.5">Bill To:</div>
              <div className="font-bold text-slate-800">Classic enterprises</div>
              <div className="text-slate-750">Plot No. 1, Shop No. 8, Koramangala, Banglore, 560034</div>
              <div className="text-slate-600 mt-1"><span className="font-semibold">Contact No.:</span> 8888888888</div>
            </div>
            {/* Invoice Details */}
            <div className="w-1/2 p-2 space-y-0.5 bg-slate-50/50">
              <div className="font-bold text-[9px] text-slate-900 mb-0.5">Invoice Details:</div>
              <div><span className="font-semibold text-slate-600">Invoice No.:</span> <span className="font-bold text-slate-800">Inv. 101</span></div>
              <div><span className="font-semibold text-slate-600">Date:</span> 02-07-2019</div>
              <div><span className="font-semibold text-slate-600">Time:</span> 12:30 PM</div>
              <div><span className="font-semibold text-slate-600">Due Date:</span> 17-07-2019</div>
            </div>
          </div>

          {/* Ship To Row */}
          <div className="border-b p-2" style={{ borderColor: border }}>
            <div className="font-bold text-[9px] text-slate-900 mb-0.5">Ship To:</div>
            <div className="text-slate-800 font-medium">Mehta Textiles, Marathalli Road, Banglore, Karnataka, 560034</div>
          </div>

          {/* Item Table */}
          <table className="w-full border-collapse text-left text-[9px]" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr className="bg-slate-50 border-b text-slate-700 font-bold" style={{ borderColor: border }}>
                {s.showSNo !== false && <th className="border-r p-1 text-center w-6" style={{ borderColor: border }}>#</th>}
                {s.showDescription !== false && <th className="border-r p-1" style={{ borderColor: border }}>Item name</th>}
                {s.showHSN !== false && <th className="border-r p-1 text-center w-12" style={{ borderColor: border }}>HSC/SAC</th>}
                {s.showQuantity !== false && <th className="border-r p-1 text-center w-12" style={{ borderColor: border }}>Quantity</th>}
                {s.showRate !== false && <th className="border-r p-1 text-right w-14" style={{ borderColor: border }}>Price/unit</th>}
                {s.showDiscount !== false && <th className="border-r p-1 text-right w-16" style={{ borderColor: border }}>Discount</th>}
                {s.showTax !== false && <th className="border-r p-1 text-right w-16" style={{ borderColor: border }}>GST</th>}
                <th className="p-1 text-right w-14">Amount</th>
              </tr>
            </thead>
            <tbody>
              {/* Row 1 */}
              <tr className="border-b border-slate-200">
                {s.showSNo !== false && <td className="border-r p-1 text-center" style={{ borderColor: border }}>1</td>}
                {s.showDescription !== false && <td className="border-r p-1 font-semibold text-slate-850" style={{ borderColor: border }}>ITEM 1</td>}
                {s.showHSN !== false && <td className="border-r p-1 text-center text-slate-600 font-mono" style={{ borderColor: border }}>1234</td>}
                {s.showQuantity !== false && <td className="border-r p-1 text-center text-slate-800" style={{ borderColor: border }}>1 + 1</td>}
                {s.showRate !== false && <td className="border-r p-1 text-right text-slate-700 font-mono" style={{ borderColor: border }}>₹ 10.00</td>}
                {s.showDiscount !== false && <td className="border-r p-1 text-right text-slate-600 font-mono" style={{ borderColor: border }}>₹ 0.10 (1%)</td>}
                {s.showTax !== false && <td className="border-r p-1 text-right text-slate-600 font-mono" style={{ borderColor: border }}>₹ 0.50 (5%)</td>}
                <td className="p-1 text-right font-bold text-slate-800 font-mono">₹ 10.40</td>
              </tr>
              {/* Row 2 */}
              <tr className="border-b bg-slate-50/30" style={{ borderColor: border }}>
                {s.showSNo !== false && <td className="border-r p-1 text-center" style={{ borderColor: border }}>2</td>}
                {s.showDescription !== false && <td className="border-r p-1 font-semibold text-slate-850" style={{ borderColor: border }}>ITEM 2</td>}
                {s.showHSN !== false && <td className="border-r p-1 text-center text-slate-600 font-mono" style={{ borderColor: border }}>6325</td>}
                {s.showQuantity !== false && <td className="border-r p-1 text-center text-slate-800" style={{ borderColor: border }}>1</td>}
                {s.showRate !== false && <td className="border-r p-1 text-right text-slate-700 font-mono" style={{ borderColor: border }}>₹ 30.00</td>}
                {s.showDiscount !== false && <td className="border-r p-1 text-right text-slate-600 font-mono" style={{ borderColor: border }}>₹ 0.00 (0%)</td>}
                {s.showTax !== false && <td className="border-r p-1 text-right text-slate-600 font-mono" style={{ borderColor: border }}>₹ 5.40 (18%)</td>}
                <td className="p-1 text-right font-bold text-slate-800 font-mono">₹ 35.40</td>
              </tr>
              {/* Total Row */}
              <tr className="bg-slate-50 font-bold border-b text-slate-800" style={{ borderColor: border }}>
                {s.showSNo !== false && <td className="border-r p-1" style={{ borderColor: border }}></td>}
                {s.showDescription !== false && <td className="border-r p-1 text-left" style={{ borderColor: border }}>TOTAL</td>}
                {s.showHSN !== false && <td className="border-r p-1" style={{ borderColor: border }}></td>}
                {s.showQuantity !== false && <td className="border-r p-1 text-center" style={{ borderColor: border }}>2 + 1</td>}
                {s.showRate !== false && <td className="border-r p-1" style={{ borderColor: border }}></td>}
                {s.showDiscount !== false && <td className="border-r p-1 text-right font-mono" style={{ borderColor: border }}>₹ 0.10</td>}
                {s.showTax !== false && <td className="border-r p-1 text-right font-mono" style={{ borderColor: border }}>₹ 5.90</td>}
                <td className="p-1 text-right font-mono">₹ 45.80</td>
              </tr>
            </tbody>
          </table>

          {/* Tax Summary & Totals Panel columns */}
          <div className="flex border-b" style={{ borderColor: border }}>
            {/* Left Column: Tax Summary */}
            <div className="w-[60%] border-r p-1.5" style={{ borderColor: border }}>
              {s.taxDetails !== false && (
                <>
                  <div className="font-bold text-[8px] uppercase text-slate-500 mb-1">Tax Summary:</div>
                  <table className="w-full border-collapse text-[8px] text-center border" style={{ borderCollapse: 'collapse', borderColor: border }}>
                    <thead>
                      <tr className="bg-slate-100 font-bold text-slate-700">
                        <th className="border p-0.5" rowSpan="2" style={{ borderColor: border }}>HSN/ SAC</th>
                        <th className="border p-0.5" rowSpan="2" style={{ borderColor: border }}>Taxable amount(₹)</th>
                        <th className="border p-0.5" colSpan="2" style={{ borderColor: border }}>CGST</th>
                        <th className="border p-0.5" colSpan="2" style={{ borderColor: border }}>SGST</th>
                        <th className="border p-0.5" rowSpan="2" style={{ borderColor: border }}>Total Tax Amount(₹)</th>
                      </tr>
                      <tr className="bg-slate-100 font-bold text-slate-700">
                        <th className="border p-0.5" style={{ borderColor: border }}>Rate(%)</th>
                        <th className="border p-0.5" style={{ borderColor: border }}>Amount(₹)</th>
                        <th className="border p-0.5" style={{ borderColor: border }}>Rate(%)</th>
                        <th className="border p-0.5" style={{ borderColor: border }}>Amount(₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border" style={{ borderColor: border }}>
                        <td className="border p-0.5 font-mono" style={{ borderColor: border }}>1234</td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 50.20</td>
                        <td className="border p-0.5" style={{ borderColor: border }}>2.5%</td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 1.26</td>
                        <td className="border p-0.5" style={{ borderColor: border }}>2.5%</td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 1.26</td>
                        <td className="border p-0.5 text-right font-mono font-bold" style={{ borderColor: border }}>₹ 2.52</td>
                      </tr>
                      <tr className="border" style={{ borderColor: border }}>
                        <td className="border p-0.5 font-mono" style={{ borderColor: border }}>6325</td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 30.00</td>
                        <td className="border p-0.5" style={{ borderColor: border }}>9.0%</td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 2.70</td>
                        <td className="border p-0.5" style={{ borderColor: border }}>9.0%</td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 2.70</td>
                        <td className="border p-0.5 text-right font-mono font-bold" style={{ borderColor: border }}>₹ 5.40</td>
                      </tr>
                      <tr className="bg-slate-50 font-bold border" style={{ borderColor: border }}>
                        <td className="border p-0.5" style={{ borderColor: border }}>Total</td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 80.20</td>
                        <td className="border p-0.5" style={{ borderColor: border }}></td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 3.96</td>
                        <td className="border p-0.5" style={{ borderColor: border }}></td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 3.96</td>
                        <td className="border p-0.5 text-right font-mono" style={{ borderColor: border }}>₹ 7.92</td>
                      </tr>
                    </tbody>
                  </table>
                </>
              )}
            </div>

            {/* Right Column: Invoice Totals */}
            <div className="w-[40%] p-1.5 text-[8.5px] space-y-0.5">
              <div className="flex justify-between border-b border-slate-205 pb-0.5"><span className="text-slate-600 font-semibold">Sub Total:</span><span className="font-bold font-mono">₹ 45.80</span></div>
              <div className="flex justify-between border-b border-slate-205 pb-0.5"><span className="text-slate-600">Discount (12%):</span><span className="font-mono">₹ 5.50</span></div>
              <div className="flex justify-between border-b border-slate-205 pb-0.5"><span className="text-slate-600">Tax (5%):</span><span className="font-mono">₹ 2.02</span></div>
              <div className="flex justify-between border-b border-slate-205 pb-0.5"><span className="text-slate-600">TCS (1%):</span><span className="font-mono">₹ 0.42</span></div>
              <div className="flex justify-between font-bold border-b pb-1 text-slate-900" style={{ borderColor: border }}><span className="text-[9px]">Total:</span><span className="text-[9px] font-mono">₹ 42.32</span></div>
              <div className="pt-0.5"><span className="text-slate-600 font-semibold block">Invoice Amount In Words:</span><span className="italic font-medium text-slate-800">Forty Two Rupees and Thirty Two Paisa only</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-1"><span className="text-slate-600">Received:</span><span className="font-mono">₹ 12.00</span></div>
              <div className="flex justify-between text-red-600 font-bold"><span className="">Balance:</span><span className="font-mono">₹ 30.32</span></div>
              <div className="flex justify-between text-emerald-600 font-bold border-t border-slate-200 pt-1"><span className="">You Saved:</span><span className="font-mono">₹ 111.60</span></div>
            </div>
          </div>

          {/* Footer Grid */}
          <div className="flex">
            {/* Left side: Description & Bank details */}
            <div className="w-1/2 border-r flex flex-col justify-between" style={{ borderColor: border }}>
              {/* Description */}
              <div className="border-b p-2" style={{ borderColor: border }}>
                <div className="font-bold text-[8.5px] uppercase text-slate-500 mb-0.5">Description:</div>
                <div className="text-slate-800 font-semibold">Sale Description</div>
              </div>
              {/* Bank Details */}
              {s.printBankDetails && (
                <div className="p-2">
                  <div className="font-bold text-[8.5px] uppercase text-slate-500 mb-1">Bank Details:</div>
                  <div className="flex items-center gap-2.5">
                    {/* QR Code */}
                    {s.bankQrCodeUrl && (
                      <div className="w-10 h-10 border border-slate-400 bg-white p-0.5 flex-shrink-0">
                        <img src={s.bankQrCodeUrl} className="w-full h-full object-contain" alt="QR" />
                      </div>
                    )}
                    {/* Info */}
                    <div className="text-[8px] text-slate-700 font-medium leading-normal">
                      <div>Bank Name: {s.bankName || '123123123123'}</div>
                      <div>Bank Account No.: {s.bankAccountNumber || '12312312312'}</div>
                      <div>Bank IFSC code: {s.bankIfscCode || '123123123'}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right side: Terms & Conditions & For Signature */}
            <div className="w-1/2 flex flex-col justify-between">
              {/* Terms */}
              <div className="border-b p-2" style={{ borderColor: border }}>
                <div className="font-bold text-[8.5px] uppercase text-slate-500 mb-0.5">Terms & Conditions:</div>
                <div className="text-slate-650 leading-relaxed font-semibold">Thanks for doing business with us!</div>
              </div>
              {/* For signature */}
              <div className="p-2 flex flex-col justify-between h-20 bg-slate-50/30">
                <div className="font-bold text-[8px] text-right text-slate-700">For: {s.companyName || 'My Company'}</div>
                <div className="flex justify-end pr-3">
                  {s.printSignature !== false ? (
                    s.signatureUrl ? (
                      <img src={s.signatureUrl} alt="Sign" className="h-10 w-24 object-contain mx-auto" />
                    ) : (
                      <div className="w-14 h-6 border border-dashed border-slate-300 bg-white flex items-center justify-center text-[7.5px] text-slate-400 italic rounded">
                        Sign
                      </div>
                    )
                  ) : <div className="h-6"></div>}
                </div>
                <div className="text-right font-bold text-[8px] text-slate-700">{s.signatureText || 'Authorized Signatory'}</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  const pc = s.primaryColor || '#2563EB';
  const border = s.borderColor || '#D1D5DB';
  const fbHeaderBg = s.headerBg || '#FFFFFF';
  const fbHeaderText = s.headerText || '#111827';
  const fbFooterBg = s.footerColor || '#F9FAFB';

  // Font size map
  const companySize = { Small: 13, Medium: 16, Large: 20, 'Extra Large': 24 }[s.companyNameTextSize] || 18;
  const bodySize = { Small: 9, Medium: 10, Large: 11 }[s.invoiceTextSize] || 10;

  const fbITEMS = [
    { name: 'Sample Product A', hsn: '8471', qty: 2, unit: 'PCS', rate: 500, discount: 50, tax: 18, mrp: 600 },
    { name: 'Sample Product B', hsn: '8473', qty: 1, unit: 'PCS', rate: 1200, discount: 0, tax: 12, mrp: 1200 },
  ];

  const calcAmount = (item) => item.qty * item.rate - item.discount;
  const fbSubtotal = fbITEMS.reduce((acc, i) => acc + calcAmount(i), 0);
  const fbTotalTax = fbITEMS.reduce((acc, i) => acc + (calcAmount(i) * i.tax) / 100, 0);
  const fbGrandTotal = fbSubtotal + fbTotalTax;

  return (
    <div
      className="bg-white shadow-xl rounded-lg overflow-hidden border"
      style={{
        width: 480,
        fontFamily: "'Inter', sans-serif",
        fontSize: bodySize,
        borderColor: border,
        color: '#111827',
      }}
    >
      {/* Header */}
      <div style={{ background: fbHeaderBg, borderBottom: `1px solid ${border}`, padding: '16px 18px' }}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            {s.printLogo && s.logoUrl && (
              <img src={s.logoUrl} alt="logo" className="mb-2 object-contain" style={{ height: 36, maxWidth: 100 }} />
            )}
            {s.printCompanyName && (
              <div className="font-bold leading-tight" style={{ fontSize: companySize, color: fbHeaderText }}>
                {s.companyName || 'My Company'}
              </div>
            )}
            {s.printAddress && (
              <div className="mt-1 text-gray-500" style={{ fontSize: bodySize }}>
                {s.address || '123 Business Street, City, State - 400001'}
              </div>
            )}
            {s.printPhone && (
              <div className="text-gray-500" style={{ fontSize: bodySize }}>
                Ph: {s.phone || '9913039185'}
              </div>
            )}
            {s.printEmail && (
              <div className="text-gray-500" style={{ fontSize: bodySize }}>
                {s.email || 'info@mycompany.com'}
              </div>
            )}
            {s.printGSTIN && (
              <div className="text-gray-500" style={{ fontSize: bodySize }}>
                GSTIN: {s.gstin || '27AAAAA0000A1Z5'}
              </div>
            )}
          </div>
          {/* Invoice title */}
          <div className="text-right flex-shrink-0 ml-4">
            <div className="font-bold tracking-wide" style={{ color: pc, fontSize: bodySize + 5 }}>
              {s.transactionNames?.Invoice || 'INVOICE'}
            </div>
            <div className="mt-2 text-gray-500" style={{ fontSize: bodySize }}>
              <span className="text-gray-700 font-semibold">Invoice No:</span> INV-001
            </div>
            <div className="text-gray-500" style={{ fontSize: bodySize }}>
              <span className="text-gray-700 font-semibold">Date:</span> {new Date().toLocaleDateString('en-IN')}
            </div>
            <div className="text-gray-500" style={{ fontSize: bodySize }}>
              <span className="text-gray-700 font-semibold">Due Date:</span> {new Date(Date.now() + 15 * 86400000).toLocaleDateString('en-IN')}
            </div>
          </div>
        </div>

        {/* Party */}
        <div className="mt-3 flex gap-4">
          <div className="flex-1 p-2 rounded" style={{ background: '#F9FAFB', border: `1px solid ${border}` }}>
            <div className="font-semibold mb-0.5" style={{ color: pc, fontSize: bodySize }}>BILL TO</div>
            <div className="font-medium text-gray-800" style={{ fontSize: bodySize }}>John Doe / Acme Corp</div>
            <div className="text-gray-500" style={{ fontSize: bodySize }}>456 Client Ave, Mumbai</div>
            <div className="text-gray-500" style={{ fontSize: bodySize }}>GSTIN: 27BBBBB0000B1Z6</div>
          </div>
          <div className="flex-1 p-2 rounded" style={{ background: '#F9FAFB', border: `1px solid ${border}` }}>
            <div className="font-semibold mb-0.5" style={{ color: pc, fontSize: bodySize }}>SHIP TO</div>
            <div className="font-medium text-gray-800" style={{ fontSize: bodySize }}>John Doe</div>
            <div className="text-gray-500" style={{ fontSize: bodySize }}>456 Client Ave, Mumbai</div>
            <div className="text-gray-500" style={{ fontSize: bodySize }}>Mobile: 9876543210</div>
          </div>
        </div>
      </div>

      {/* Item Table */}
      <div style={{ borderBottom: `1px solid ${border}` }}>
        {/* Column headers */}
        <div
          className="flex items-center px-3 py-1.5 font-semibold"
          style={{ background: pc, color: '#fff', fontSize: bodySize }}
        >
          <span className="w-5 flex-shrink-0">#</span>
          <span className="flex-1">Item Name</span>
          {s.showHSN && <span className="w-12 text-right">HSN</span>}
          {s.showQuantity !== false && <span className="w-8 text-right">Qty</span>}
          {s.showUnit && <span className="w-8 text-center">Unit</span>}
          {s.showRate !== false && <span className="w-12 text-right">Rate</span>}
          {s.showDiscount && <span className="w-10 text-right">Disc.</span>}
          {s.showTax && <span className="w-10 text-right">Tax%</span>}
          {s.showAmount !== false && <span className="w-14 text-right">Amount</span>}
        </div>

        {/* Rows */}
        {fbITEMS.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center px-3 py-1"
            style={{
              borderBottom: `1px solid ${border}`,
              background: idx % 2 === 1 ? '#FAFAFA' : '#FFFFFF',
              fontSize: bodySize,
            }}
          >
            <span className="w-5 flex-shrink-0 text-gray-500">{idx + 1}</span>
            <span className="flex-1 text-gray-800 font-medium">{item.name}</span>
            {s.showHSN && <span className="w-12 text-right text-gray-500">{item.hsn}</span>}
            {s.showQuantity !== false && <span className="w-8 text-right text-gray-700">{item.qty}</span>}
            {s.showUnit && <span className="w-8 text-center text-gray-500">{item.unit}</span>}
            {s.showRate !== false && <span className="w-12 text-right text-gray-700">₹{item.rate}</span>}
            {s.showDiscount && <span className="w-10 text-right text-gray-500">₹{item.discount}</span>}
            {s.showTax && <span className="w-10 text-right text-gray-500">{item.tax}%</span>}
            {s.showAmount !== false && (
              <span className="w-14 text-right font-medium" style={{ color: pc }}>₹{calcAmount(item).toLocaleString('en-IN')}</span>
            )}
          </div>
        ))}

        {/* Min empty rows */}
        {Array.from({ length: Math.max(0, (s.minTableRows || 0) - fbITEMS.length) }).map((_, i) => (
          <div key={`empty-${i}`} className="flex px-3 py-1" style={{ borderBottom: `1px solid ${border}`, fontSize: bodySize, color: '#transparent' }}>
            <span className="w-5">&nbsp;</span>
            <span className="flex-1">&nbsp;</span>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="flex" style={{ borderBottom: `1px solid ${border}` }}>
        {/* Left: taxes */}
        {s.taxDetails && (
          <div className="flex-1 px-3 py-2" style={{ fontSize: bodySize }}>
            <div className="font-semibold mb-1" style={{ color: pc }}>Tax Summary</div>
            {fbITEMS.map((item, i) => (
              <div key={i} className="flex justify-between text-gray-500">
                <span>{item.tax}% GST on ₹{calcAmount(item)}</span>
                <span>₹{((calcAmount(item) * item.tax) / 100).toFixed(2)}</span>
              </div>
            ))}
          </div>
        )}

        {/* Right: totals */}
        <div className="w-44 px-3 py-2" style={{ fontSize: bodySize }}>
          <div className="flex justify-between text-gray-600 mb-0.5">
            <span>Subtotal</span><span>₹{fbSubtotal.toLocaleString('en-IN')}</span>
          </div>
          {s.taxDetails && (
            <div className="flex justify-between text-gray-600 mb-0.5">
              <span>GST</span><span>₹{fbTotalTax.toFixed(2)}</span>
            </div>
          )}
          {s.youSaved && (
            <div className="flex justify-between mb-0.5" style={{ color: '#16A34A' }}>
              <span>You Saved</span><span>-₹50</span>
            </div>
          )}
          <div
            className="flex justify-between font-bold border-t mt-1 pt-1"
            style={{ fontSize: bodySize + 1, color: pc, borderColor: border }}
          >
            <span>Total</span><span>₹{fbGrandTotal.toLocaleString('en-IN', { maximumFractionDigits: s.amountWithDecimal ? 2 : 0 })}</span>
          </div>
          {s.receivedAmount && (
            <div className="flex justify-between text-gray-600 mt-0.5">
              <span>Received</span><span>₹{fbGrandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
            </div>
          )}
          {s.balanceAmount && (
            <div className="flex justify-between font-semibold" style={{ color: '#EF4444' }}>
              <span>Balance</span><span>₹0</span>
            </div>
          )}
          {s.totalItemQuantity && (
            <div className="flex justify-between text-gray-500 border-t mt-1 pt-1" style={{ borderColor: border }}>
              <span>Total Qty</span><span>3</span>
            </div>
          )}
          {s.amountInWords && (
            <div className="mt-1 text-gray-400 italic" style={{ fontSize: bodySize - 1 }}>
              Rupees {fbGrandTotal > 0 ? 'One Thousand Eight Hundred Fourteen' : 'Zero'} Only
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: fbFooterBg, padding: '10px 18px', borderTop: `1px solid ${border}` }}>
        {s.printTermsAndConditions && (
          <div className="mb-2" style={{ fontSize: bodySize }}>
            <span className="font-semibold text-gray-700">Terms & Conditions: </span>
            <span className="text-gray-500">Goods once sold will not be returned. All disputes subject to local jurisdiction.</span>
          </div>
        )}
        {s.printDescription && (
          <div className="mb-2 text-gray-500" style={{ fontSize: bodySize }}>
            Note: Please make payment within 15 days of invoice date.
          </div>
        )}
        <div className="flex items-end justify-between mt-3">
          {s.printReceivedBy && (
            <div className="text-center" style={{ fontSize: bodySize }}>
              <div className="border-t pt-1 w-24" style={{ borderColor: '#6B7280' }}>
                <span className="text-gray-500">Received By</span>
              </div>
            </div>
          )}
          {s.printSignature && (
            <div className="text-center ml-auto" style={{ fontSize: bodySize }}>
              <div className="text-gray-400 italic mb-1 text-right" style={{ fontSize: bodySize - 1 }}>For {s.companyName || 'My Company'}</div>
              <div className="border-t pt-1 w-28" style={{ borderColor: '#6B7280' }}>
                <span className="text-gray-700 font-medium">{s.signatureText || 'Authorized Signatory'}</span>
              </div>
            </div>
          )}
        </div>
        {s.printAcknowledgement && (
          <div className="mt-2 p-1.5 rounded text-center text-gray-500" style={{ fontSize: bodySize, background: '#F3F4F6', border: `1px dashed ${border}` }}>
            Acknowledgement Copy
          </div>
        )}
        {s.printDuplicate && (
          <div className="mt-2 border-t-2 border-dashed pt-2 text-center text-gray-400" style={{ borderColor: '#9CA3AF', fontSize: bodySize }}>- - - DUPLICATE - - -</div>
        )}
      </div>
    </div>
  );
}
