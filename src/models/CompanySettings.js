// src/models/StoreSettings.js

const mongoose = require('mongoose');

const storeSettingsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    shopName: {
      type: String,
      required: true,
      trim: true,
      default: 'My Business'
    },
    address: {
      type: String,
      trim: true,
      default: ''
    },
    phoneNumber: {
      type: String,
      trim: true,
      default: ''
    },
    email: {
      type: String,
      trim: true,
      default: ''
    },
    gstin: {
      type: String,
      trim: true,
      default: ''
    },
    logoUrl: {
      type: String,
      default: ''
    },
    defaultInvoiceTemplate: {
      type: String,
      enum: ['Standard', 'Modern', 'Thermal', 'TaxInvoice', 'Minimalist', 'Commercial', 'Proforma'],
      default: 'Standard',
    },
    invoiceThemeColor: {
      type: String,
      default: '#2563eb', // default blue
    },
    businessType: {
      type: String,
      enum: ['Retail', 'Wholesale', 'Manufacturing'],
      default: 'Retail',
    },
    businessCurrency: {
      type: String,
      default: '₹'
    },
    enablePasscode: {
      type: Boolean,
      default: false
    },
    passcodePin: {
      type: String,
      default: ''
    },
    decimalPlaces: {
      type: Number,
      default: 2
    },
    stopSaleOnNegativeStock: {
      type: Boolean,
      default: false
    },
    blockNewItemsFromTxn: {
      type: Boolean,
      default: false
    },
    blockNewPartiesFromTxn: {
      type: Boolean,
      default: false
    },
    gstinNumber: {
      type: Boolean,
      default: true
    },
    
    // Printer Type
    printerType: {
      type: String,
      enum: ['Regular', 'Thermal'],
      default: 'Regular'
    },

    // Regular Printer configuration
    regularLayoutTheme: {
      type: String,
      default: 'GST Theme 1'
    },
    regularThemeColor: {
      type: String,
      default: '#2563eb'
    },
    printRepeatHeader: {
      type: Boolean,
      default: false
    },
    
    // Print Company Info / Header toggles & overrides
    printCompanyName: {
      type: Boolean,
      default: true
    },
    customCompanyName: {
      type: String,
      default: ''
    },
    printCompanyLogo: {
      type: Boolean,
      default: true
    },
    customLogoUrl: {
      type: String,
      default: ''
    },
    printAddress: {
      type: Boolean,
      default: true
    },
    customAddress: {
      type: String,
      default: ''
    },
    printEmail: {
      type: Boolean,
      default: true
    },
    customEmail: {
      type: String,
      default: ''
    },
    printPhone: {
      type: Boolean,
      default: true
    },
    customPhone: {
      type: String,
      default: ''
    },
    printGSTIN: {
      type: Boolean,
      default: true
    },
    customGSTIN: {
      type: String,
      default: ''
    },
    autoSendEmail: {
      type: Boolean,
      default: false
    },

    // Email notification configuration
    notificationEmailFrom: {
      type: String,
      trim: true,
      default: ''
    },

    // Paper size, layout sizes
    paperSize: {
      type: String,
      enum: ['A4', 'A5', 'Letter', 'Legal'],
      default: 'A4'
    },
    orientation: {
      type: String,
      enum: ['Portrait', 'Landscape'],
      default: 'Portrait'
    },
    companyNameTextSize: {
      type: String,
      enum: ['Small', 'Medium', 'Large', 'Extra Large'],
      default: 'Large'
    },
    invoiceTextSize: {
      type: String,
      enum: ['Small', 'Medium', 'Large'],
      default: 'Large'
    },

    // Totals & Taxes checkboxes
    printTotalQty: {
      type: Boolean,
      default: true
    },
    amountWithDecimal: {
      type: Boolean,
      default: true
    },
    printReceivedAmount: {
      type: Boolean,
      default: true
    },
    printBalanceAmount: {
      type: Boolean,
      default: false
    },
    printCurrentBalance: {
      type: Boolean,
      default: false
    },
    printTaxDetails: {
      type: Boolean,
      default: true
    },
    printYouSaved: {
      type: Boolean,
      default: false
    },
    printAmountWithGrouping: {
      type: Boolean,
      default: true
    },
    amountInWordsFormat: {
      type: String,
      enum: ['Indian', 'International'],
      default: 'Indian'
    },

    // Layout-specific extra fields
    companyTagline: {
      type: String,
      default: ''
    },
    poReference: {
      type: String,
      default: ''
    },
    invoiceNotes: {
      type: String,
      default: ''
    },
    descriptionText: {
      type: String,
      default: ''
    },

    // Bank Details
    printBankDetails: {
      type: Boolean,
      default: false
    },
    bankAccountHolderName: {
      type: String,
      default: ''
    },
    bankName: {
      type: String,
      default: ''
    },
    bankAccountNumber: {
      type: String,
      default: ''
    },
    bankIfscCode: {
      type: String,
      default: ''
    },
    bankBranchName: {
      type: String,
      default: ''
    },
    bankQrCodeUrl: {
      type: String,
      default: ''
    },

    // Footer options
    printDescription: {
      type: Boolean,
      default: true
    },
    printSignature: {
      type: Boolean,
      default: true
    },
    signatureText: {
      type: String,
      default: 'Authorized Signatory'
    },
    signatureUrl: {
      type: String,
      default: ''
    },
    paymentMode: { type: Boolean, default: false },
    printAcknowledgement: { type: Boolean, default: false },
    printReceivedBy: { type: Boolean, default: true },
    printDeliveredBy: { type: Boolean, default: true },

    // Layout and Item Table
    extraSpaceTop: {
      type: Number,
      default: 0
    },
    transactionNames: {
      type: Object,
      default: {}
    },
    expandTable: {
      type: Boolean,
      default: true
    },
    minTableRows: {
      type: Number,
      default: 0
    },
    showSNo: { type: Boolean, default: true },
    showItemCode: { type: Boolean, default: false },
    showHSN: { type: Boolean, default: true },
    showDiscount: { type: Boolean, default: true },
    showTax: { type: Boolean, default: true },
    showUnit: { type: Boolean, default: true },
    showQuantity: { type: Boolean, default: true },
    showRate: { type: Boolean, default: true },
    showAmount: { type: Boolean, default: true },
    showDescription: { type: Boolean, default: true },
    showBatchNo: { type: Boolean, default: false },
    showExpDate: { type: Boolean, default: false },
    showMfgDate: { type: Boolean, default: false },
    showSize: { type: Boolean, default: false },
    showModelNo: { type: Boolean, default: false },
    showSerialNo: { type: Boolean, default: false },
    showMRP: { type: Boolean, default: false },
    showUOM: { type: Boolean, default: false },

    // Thermal Printer configuration
    thermalLayoutTheme: {
      type: String,
      default: 'theme1'
    },
    thermalPrintingType: {
      type: String,
      enum: ['Text Printing', 'Graphics Printing'],
      default: 'Text Printing'
    },
    thermalUseTextStylingBold: {
      type: Boolean,
      default: true
    },
    thermalAutoCut: {
      type: Boolean,
      default: true
    },
    thermalOpenCashDrawer: {
      type: Boolean,
      default: true
    },
    thermalExtraLines: {
      type: Number,
      default: 0
    },
    thermalCopies: {
      type: Number,
      default: 1
    },
    thermalPrintCompanyName: {
      type: Boolean,
      default: true
    },
    thermalCompanyName: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('CompanySettings', storeSettingsSchema);
