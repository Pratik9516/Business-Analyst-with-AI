// client/src/pages/Settings.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStoreSettings, updateStoreSettings, updateStoreProfile } from '../services/settings';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import {
  Search, CheckCircle, Loader2, X, HelpCircle, Edit2,
  User, Building2, Phone, Mail, Lock, Eye, EyeOff,
  AlertTriangle, Shield, KeyRound, ChevronLeft, ChevronRight,
  Settings as SettingsIcon, Printer, UserCircle, Sliders,
} from 'lucide-react';
import PrintSettings from '../components/PrintSettings';
import EditProfile from '../components/EditProfile';
import MultiFirmManager from '../components/MultiFirmManager';

const SIDEBAR_ITEMS = ['GENERAL', 'PRINT', 'PROFILE'];

const inputCls = (err) =>
  `w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:ring-2 focus:bg-white ${
    err
      ? 'border-red-300 focus:ring-red-200'
      : 'border-slate-200 focus:border-indigo-300 focus:ring-indigo-200'
  }`;

function HelpTooltip({ text }) {
  const [visible, setVisible] = useState(false);
  return (
    <span 
      className="relative flex items-center justify-center" 
      onClick={(e) => { e.preventDefault(); setVisible(!visible); }}
      onMouseLeave={() => setVisible(false)}
    >
      <HelpCircle className="h-3.5 w-3.5 text-gray-400 cursor-help flex-shrink-0 hover:text-gray-600 transition-colors" />
      {visible && text && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-48 rounded bg-gray-800 px-2 py-1.5 text-[11px] text-white shadow-lg whitespace-normal text-center leading-tight pointer-events-none after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-gray-800">
          {text}
        </span>
      )}
    </span>
  );
}

// Reusable checkbox row matching the reference image
function SettingRow({ checked, onChange, label, info }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group py-1.5">
      <input
        type="checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-400 cursor-pointer flex-shrink-0"
      />
      <span className="text-[13px] text-gray-700 select-none">{label}</span>
      {info && <HelpTooltip text={typeof info === 'string' ? info : "More details"} />}
    </label>
  );
}

export default function SettingsPage() {
  const { user, updateUser, changePassword } = useAuth();
  const { setCurrency: setGlobalCurrency } = useCurrency();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [apiError, setApiError] = useState('');
  const { tab } = useParams();
  const activeSection = (tab || 'general').toUpperCase();

  // â”€â”€ Profile section state â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [profileName, setProfileName] = useState('');
  const [profileCompany, setProfileCompany] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');

  // â”€â”€ Password section state â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pwdSaving, setPwdSaving] = useState(false);
  const [pwdSuccess, setPwdSuccess] = useState('');
  const [pwdError, setPwdError] = useState('');

  const flash = (setMsg, msg, delay = 4000) => {
    setMsg(msg);
    setTimeout(() => setMsg(''), delay);
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileError('');
    if (!profileName.trim()) { setProfileError('Name cannot be empty.'); return; }
    setProfileSaving(true);
    try {
      await updateUser({ name: profileName.trim(), companyName: profileCompany.trim(), phoneNumber: profilePhone.trim() });
      flash(setProfileSuccess, 'Profile updated successfully.');
    } catch (err) {
      setProfileError(err.response?.data?.error || 'Failed to update profile.');
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    setPwdError('');
    if (!currentPwd || !newPwd || !confirmPwd) { setPwdError('All password fields are required.'); return; }
    if (newPwd.length < 6) { setPwdError('New password must be at least 6 characters.'); return; }
    if (newPwd !== confirmPwd) { setPwdError('New passwords do not match.'); return; }
    setPwdSaving(true);
    try {
      await changePassword({ currentPassword: currentPwd, newPassword: newPwd });
      flash(setPwdSuccess, 'Password changed successfully.');
      setCurrentPwd(''); setNewPwd(''); setConfirmPwd('');
    } catch (err) {
      setPwdError(err.response?.data?.error || 'Failed to change password.');
    } finally {
      setPwdSaving(false);
    }
  };

  // ── General settings state ──────────────────────────────────
  const [enablePasscode, setEnablePasscode] = useState(false);
  const [passcodePin, setPasscodePin] = useState('');
  const [businessCurrency, setBusinessCurrency] = useState('₹');
  const [decimalPlaces, setDecimalPlaces] = useState(2);
  const [gstinNumber, setGstinNumber] = useState(true);
  const [stopSaleOnNegativeStock, setStopSaleOnNegativeStock] = useState(false);
  const [blockNewItemsFromTxn, setBlockNewItemsFromTxn] = useState(false);
  const [blockNewPartiesFromTxn, setBlockNewPartiesFromTxn] = useState(false);
  const [autoSendEmail, setAutoSendEmail] = useState(false);

  // Multi Firm
  const [multiFirm, setMultiFirm] = useState(false);

  // Zoom
  const [zoomLevel, setZoomLevel] = useState(100);

  // Print settings (preserved from old implementation)
  const [regularLayoutTheme, setRegularLayoutTheme] = useState('GST Theme 1');
  const [regularThemeColor, setRegularThemeColor] = useState('#2563eb');
  const [printCompanyName, setPrintCompanyName] = useState(true);
  const [customCompanyName, setCustomCompanyName] = useState('');
  const [printCompanyLogo, setPrintCompanyLogo] = useState(true);
  const [customLogoUrl, setCustomLogoUrl] = useState('');
  const [printAddress, setPrintAddress] = useState(true);
  const [customAddress, setCustomAddress] = useState('');
  const [printEmail, setPrintEmail] = useState(true);
  const [customEmail, setCustomEmail] = useState('');
  const [printPhone, setPrintPhone] = useState(true);
  const [customPhone, setCustomPhone] = useState('');
  const [printGSTIN, setPrintGSTIN] = useState(true);
  const [customGSTIN, setCustomGSTIN] = useState('');
  const [paperSize, setPaperSize] = useState('A4');
  const [orientation, setOrientation] = useState('Portrait');
  const [printTaxDetails, setPrintTaxDetails] = useState(true);
  const [printTotalQty, setPrintTotalQty] = useState(true);
  const [amountWithDecimal, setAmountWithDecimal] = useState(true);
  const [printReceivedAmount, setPrintReceivedAmount] = useState(true);
  const [printBalanceAmount, setPrintBalanceAmount] = useState(false);
  const [amountInWordsFormat, setAmountInWordsFormat] = useState('Indian');
  const [businessType, setBusinessType] = useState('Retail');
  const [companyTagline, setCompanyTagline] = useState('');
  const [invoiceNotes, setInvoiceNotes] = useState('');
  const [poReference, setPoReference] = useState('');
  const [printBankDetails, setPrintBankDetails] = useState(false);
  const [bankAccountHolderName, setBankAccountHolderName] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [bankIfscCode, setBankIfscCode] = useState('');
  const [bankBranchName, setBankBranchName] = useState('');
  const [printYouSaved, setPrintYouSaved] = useState(false);
  const [printAmountWithGrouping, setPrintAmountWithGrouping] = useState(true);
  const [printCurrentBalance, setPrintCurrentBalance] = useState(false);
  const [printDescription, setPrintDescription] = useState(true);
  const [printRepeatHeader, setPrintRepeatHeader] = useState(false);
  const [companyNameTextSize, setCompanyNameTextSize] = useState('Large');
  const [invoiceTextSize, setInvoiceTextSize] = useState('Large');
  const [thermalPrintingType, setThermalPrintingType] = useState('Text Printing');
  const [thermalUseTextStylingBold, setThermalUseTextStylingBold] = useState(true);
  const [thermalAutoCut, setThermalAutoCut] = useState(true);
  const [thermalOpenCashDrawer, setThermalOpenCashDrawer] = useState(true);
  const [thermalExtraLines, setThermalExtraLines] = useState(0);
  const [thermalCopies, setThermalCopies] = useState(1);
  const [thermalPrintCompanyName, setThermalPrintCompanyName] = useState(true);
  const [thermalCompanyName, setThermalCompanyName] = useState('');


  // Populate profile fields when user loads
  useEffect(() => {
    if (user) {
      setProfileName(user.name || '');
      setProfileCompany(user.companyName || '');
      setProfilePhone(user.phoneNumber || '');
    }
  }, [user]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getStoreSettings();
        if (res.success && res.settings) {
          const s = res.settings;
          setBusinessType(s.businessType || 'Retail');
          setRegularLayoutTheme(s.regularLayoutTheme || 'GST Theme 1');
          setRegularThemeColor(s.regularThemeColor || '#2563eb');
          setPrintRepeatHeader(s.printRepeatHeader ?? false);
          setPrintCompanyName(s.printCompanyName ?? true);
          setCustomCompanyName(s.customCompanyName || s.shopName || '');
          setPrintCompanyLogo(s.printCompanyLogo ?? true);
          setCustomLogoUrl(s.customLogoUrl || s.logoUrl || '');
          setPrintAddress(s.printAddress ?? true);
          setCustomAddress(s.customAddress || s.address || '');
          setPrintEmail(s.printEmail ?? true);
          setCustomEmail(s.customEmail || s.email || '');
          setPrintPhone(s.printPhone ?? true);
          setCustomPhone(s.customPhone || s.phoneNumber || '');
          setPrintGSTIN(s.printGSTIN ?? true);
          setCustomGSTIN(s.customGSTIN || s.gstin || '');
          setPaperSize(s.paperSize || 'A4');
          setOrientation(s.orientation || 'Portrait');
          setCompanyNameTextSize(s.companyNameTextSize || 'Large');
          setInvoiceTextSize(s.invoiceTextSize || 'Large');
          setPrintTotalQty(s.printTotalQty ?? true);
          setAmountWithDecimal(s.amountWithDecimal ?? true);
          setPrintReceivedAmount(s.printReceivedAmount ?? true);
          setPrintBalanceAmount(s.printBalanceAmount ?? false);
          setPrintCurrentBalance(s.printCurrentBalance ?? false);
          setPrintTaxDetails(s.printTaxDetails ?? true);
          setPrintYouSaved(s.printYouSaved ?? false);
          setPrintAmountWithGrouping(s.printAmountWithGrouping ?? true);
          setAmountInWordsFormat(s.amountInWordsFormat || 'Indian');
          setPrintDescription(s.printDescription ?? true);
          setCompanyTagline(s.companyTagline || '');
          setPoReference(s.poReference || '');
          setInvoiceNotes(s.invoiceNotes || '');
          setPrintBankDetails(s.printBankDetails ?? false);
          setBankAccountHolderName(s.bankAccountHolderName || '');
          setBankName(s.bankName || '');
          setBankAccountNumber(s.bankAccountNumber || '');
          setBankIfscCode(s.bankIfscCode || '');
          setBankBranchName(s.bankBranchName || '');
          setThermalPrintingType(s.thermalPrintingType || 'Text Printing');
          setThermalUseTextStylingBold(s.thermalUseTextStylingBold ?? true);
          setThermalAutoCut(s.thermalAutoCut ?? true);
          setThermalOpenCashDrawer(s.thermalOpenCashDrawer ?? true);
          setThermalExtraLines(s.thermalExtraLines ?? 0);
          setThermalCopies(s.thermalCopies ?? 1);
          setThermalPrintCompanyName(s.thermalPrintCompanyName ?? true);
          setThermalCompanyName(s.thermalCompanyName || s.shopName || '');
          setAutoSendEmail(s.autoSendEmail ?? false);
          setBusinessCurrency(s.businessCurrency || '₹');
          setEnablePasscode(s.enablePasscode ?? false);
          setPasscodePin(s.passcodePin || '');
          setDecimalPlaces(s.decimalPlaces ?? 2);
          setGstinNumber(s.gstinNumber ?? true);
          setStopSaleOnNegativeStock(s.stopSaleOnNegativeStock ?? false);
          setBlockNewItemsFromTxn(s.blockNewItemsFromTxn ?? false);
          setBlockNewPartiesFromTxn(s.blockNewPartiesFromTxn ?? false);
        }
      } catch (e) {
        setApiError('Failed to load settings.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSave = async () => {
    setUpdating(true);
    setApiError('');
    setSuccessMsg('');
    try {
      let printSettingsPayload = {};
      try {
        const lsReg = localStorage.getItem('print_settings_regular');
        if (lsReg) {
          const p = JSON.parse(lsReg);
          if (p.selectedLayout) printSettingsPayload.regularLayoutTheme = p.selectedLayout;
          if (p.themeColor) printSettingsPayload.regularThemeColor = p.themeColor;
          if (p.printRepeatHeader !== undefined) printSettingsPayload.printRepeatHeader = p.printRepeatHeader;
          if (p.printCompanyName !== undefined) printSettingsPayload.printCompanyName = p.printCompanyName;
          if (p.companyName !== undefined) printSettingsPayload.customCompanyName = p.companyName;
          if (p.printLogo !== undefined) printSettingsPayload.printCompanyLogo = p.printLogo;
          if (p.logoUrl !== undefined) printSettingsPayload.customLogoUrl = p.logoUrl;
          if (p.printAddress !== undefined) printSettingsPayload.printAddress = p.printAddress;
          if (p.address !== undefined) printSettingsPayload.customAddress = p.address;
          if (p.printEmail !== undefined) printSettingsPayload.printEmail = p.printEmail;
          if (p.email !== undefined) printSettingsPayload.customEmail = p.email;
          if (p.printPhone !== undefined) printSettingsPayload.printPhone = p.printPhone;
          if (p.phone !== undefined) printSettingsPayload.customPhone = p.phone;
          if (p.printGSTIN !== undefined) printSettingsPayload.printGSTIN = p.printGSTIN;
          if (p.gstin !== undefined) printSettingsPayload.customGSTIN = p.gstin;
          if (p.paperSize !== undefined) printSettingsPayload.paperSize = p.paperSize;
          if (p.orientation !== undefined) printSettingsPayload.orientation = p.orientation;
          if (p.companyNameTextSize !== undefined) printSettingsPayload.companyNameTextSize = p.companyNameTextSize;
          if (p.invoiceTextSize !== undefined) printSettingsPayload.invoiceTextSize = p.invoiceTextSize;
          if (p.totalItemQuantity !== undefined) printSettingsPayload.printTotalQty = p.totalItemQuantity;
          if (p.amountWithDecimal !== undefined) printSettingsPayload.amountWithDecimal = p.amountWithDecimal;
          if (p.receivedAmount !== undefined) printSettingsPayload.printReceivedAmount = p.receivedAmount;
          if (p.balanceAmount !== undefined) printSettingsPayload.printBalanceAmount = p.balanceAmount;
          if (p.currentBalanceParty !== undefined) printSettingsPayload.printCurrentBalance = p.currentBalanceParty;
          if (p.taxDetails !== undefined) printSettingsPayload.printTaxDetails = p.taxDetails;
          if (p.youSaved !== undefined) printSettingsPayload.printYouSaved = p.youSaved;
          if (p.printAmountWithGrouping !== undefined) printSettingsPayload.printAmountWithGrouping = p.printAmountWithGrouping;
          if (p.amountInWords !== undefined) printSettingsPayload.amountInWordsFormat = p.amountInWords;
          if (p.printDescription !== undefined) printSettingsPayload.printDescription = p.printDescription;
          if (p.invoiceNotes !== undefined) printSettingsPayload.invoiceNotes = p.invoiceNotes;
          if (p.printBankDetails !== undefined) printSettingsPayload.printBankDetails = p.printBankDetails;
          if (p.bankAccountHolderName !== undefined) printSettingsPayload.bankAccountHolderName = p.bankAccountHolderName;
          if (p.bankName !== undefined) printSettingsPayload.bankName = p.bankName;
          if (p.bankAccountNumber !== undefined) printSettingsPayload.bankAccountNumber = p.bankAccountNumber;
          if (p.bankIfscCode !== undefined) printSettingsPayload.bankIfscCode = p.bankIfscCode;
          if (p.bankQrCodeUrl !== undefined) printSettingsPayload.bankQrCodeUrl = p.bankQrCodeUrl;
          if (p.extraSpaceTop !== undefined) printSettingsPayload.extraSpaceTop = p.extraSpaceTop;
          if (p.transactionNames !== undefined) printSettingsPayload.transactionNames = p.transactionNames;
          if (p.printSignature !== undefined) printSettingsPayload.printSignature = p.printSignature;
          if (p.signatureText !== undefined) printSettingsPayload.signatureText = p.signatureText;
          if (p.expandTable !== undefined) printSettingsPayload.expandTable = p.expandTable;
          if (p.minTableRows !== undefined) printSettingsPayload.minTableRows = p.minTableRows;
          if (p.showSNo !== undefined) printSettingsPayload.showSNo = p.showSNo;
          if (p.showItemCode !== undefined) printSettingsPayload.showItemCode = p.showItemCode;
          if (p.showHSN !== undefined) printSettingsPayload.showHSN = p.showHSN;
          if (p.showDiscount !== undefined) printSettingsPayload.showDiscount = p.showDiscount;
          if (p.showTax !== undefined) printSettingsPayload.showTax = p.showTax;
          if (p.showUnit !== undefined) printSettingsPayload.showUnit = p.showUnit;
          if (p.showQuantity !== undefined) printSettingsPayload.showQuantity = p.showQuantity;
          if (p.showRate !== undefined) printSettingsPayload.showRate = p.showRate;
          if (p.showAmount !== undefined) printSettingsPayload.showAmount = p.showAmount;
          if (p.showDescription !== undefined) printSettingsPayload.showDescription = p.showDescription;
          if (p.signatureUrl !== undefined) printSettingsPayload.signatureUrl = p.signatureUrl;
          if (p.showBatch !== undefined) printSettingsPayload.showBatchNo = p.showBatch;
          if (p.showExpDate !== undefined) printSettingsPayload.showExpDate = p.showExpDate;
          if (p.showMfgDate !== undefined) printSettingsPayload.showMfgDate = p.showMfgDate;
          if (p.showSize !== undefined) printSettingsPayload.showSize = p.showSize;
          if (p.showModelNo !== undefined) printSettingsPayload.showModelNo = p.showModelNo;
          if (p.showSerialNumber !== undefined) printSettingsPayload.showSerialNo = p.showSerialNumber;
          if (p.showMRP !== undefined) printSettingsPayload.showMRP = p.showMRP;
          if (p.showUOM !== undefined) printSettingsPayload.showUOM = p.showUOM;
          if (p.paymentMode !== undefined) printSettingsPayload.paymentMode = p.paymentMode;
          if (p.printAcknowledgement !== undefined) printSettingsPayload.printAcknowledgement = p.printAcknowledgement;
          if (p.printReceivedBy !== undefined) printSettingsPayload.printReceivedBy = p.printReceivedBy;
          if (p.printDeliveredBy !== undefined) printSettingsPayload.printDeliveredBy = p.printDeliveredBy;
          if (p.printTotalQty !== undefined) printSettingsPayload.printTotalQty = p.printTotalQty;
        }
      } catch (e) {
        console.error("Error parsing print_settings_regular", e);
      }

      const payload = {
        regularLayoutTheme, regularThemeColor, printRepeatHeader,
        printCompanyName, customCompanyName, printCompanyLogo, customLogoUrl,
        printAddress, customAddress, printEmail, customEmail,
        printPhone, customPhone, printGSTIN, customGSTIN,
        paperSize, orientation, companyNameTextSize, invoiceTextSize,
        printTotalQty, amountWithDecimal, printReceivedAmount, printBalanceAmount,
        printCurrentBalance, printTaxDetails, printYouSaved, printAmountWithGrouping,
        amountInWordsFormat, printDescription, companyTagline, poReference, invoiceNotes,
        printBankDetails, bankAccountHolderName, bankName, bankAccountNumber, bankIfscCode, bankBranchName,
        thermalPrintingType, thermalUseTextStylingBold, thermalAutoCut, thermalOpenCashDrawer,
        thermalExtraLines, thermalCopies, thermalPrintCompanyName, thermalCompanyName,
        autoSendEmail, businessCurrency,
        enablePasscode, passcodePin, decimalPlaces, gstinNumber, stopSaleOnNegativeStock, blockNewItemsFromTxn, blockNewPartiesFromTxn,
        ...printSettingsPayload
      };
      const [pRes, sRes] = await Promise.all([
        updateStoreProfile(businessType),
        updateStoreSettings(payload),
      ]);
      if (pRes.success && sRes.success) {
        setSuccessMsg('Settings saved successfully.');
        setGlobalCurrency(businessCurrency); // propagate globally
        setTimeout(() => setSuccessMsg(''), 3000);
      }
    } catch (e) {
      setApiError(e.response?.data?.error || 'Failed to save settings.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  // ── render ──────────────────────────────────────────────────────────────────────────
  return (
    <div
      className="flex overflow-hidden"
      style={{
        fontFamily: "'Inter', 'Poppins', sans-serif",
        background: '#F7F8FA',
        margin: '-2.5rem',          /* cancel dashboard-workspace padding */
        minHeight: 'calc(100vh)',
      }}
    >
      <div style={{ flex: 1, overflowY: 'auto', padding: 0 }}>

        {/* Top bar */}
        <div style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', padding: '0 32px', height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10 }}>
          <span style={{ fontWeight: 700, fontSize: 15, color: '#111827' }}>
            {activeSection.charAt(0) + activeSection.slice(1).toLowerCase().replace('&', '&')}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {successMsg && (
              <span style={{ fontSize: 12, color: '#059669', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle style={{ width: 14, height: 14 }} /> {successMsg}
              </span>
            )}
            {apiError && (
              <span style={{ fontSize: 12, color: '#DC2626', fontWeight: 600 }}>{apiError}</span>
            )}
            <button
              onClick={handleSave}
              disabled={updating}
              style={{ background: '#3B82F6', color: '#fff', border: 'none', borderRadius: 6, padding: '7px 20px', fontWeight: 600, fontSize: 13, cursor: updating ? 'not-allowed' : 'pointer', opacity: updating ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: 6 }}
            >
              {updating && <Loader2 style={{ width: 13, height: 13, animation: 'spin 1s linear infinite' }} />}
              Save
            </button>
          </div>
        </div>

        {/* GENERAL section content */}
        {activeSection === 'GENERAL' && (
          <div className="max-w-5xl mx-auto space-y-8 p-8">
              
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* ── Financial Preferences Card ── */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
                  <span className="text-xl">💱</span>
                  <h3 className="font-extrabold text-slate-800 tracking-wide">Financial Preferences</h3>
                </div>
                <div className="p-6 space-y-6 flex-1">
                  
                  {/* Business Currency */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <label className="text-[14px] font-semibold text-slate-700">Business Currency</label>
                      <HelpTooltip text="Select the primary currency for your business." />
                    </div>
                    <div className="relative">
                      <select 
                        value={businessCurrency} 
                        onChange={e => setBusinessCurrency(e.target.value)}
                        className="w-full appearance-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium hover:border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all cursor-pointer"
                      >
                        <option value="₹">INR (₹)</option>
                        <option value="$">USD ($)</option>
                        <option value="€">EUR (€)</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Amount Decimal Places */}
                  <div className="pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-[14px] font-semibold text-slate-700">Decimal Places</label>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold font-mono tracking-wider">
                        e.g. {(0).toFixed(decimalPlaces)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">Number of decimal places to show for all amounts.</p>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setDecimalPlaces(Math.max(0, decimalPlaces - 1))}
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                      >
                        -
                      </button>
                      <input
                        type="number" min={0} max={4} value={decimalPlaces}
                        onChange={e => setDecimalPlaces(Number(e.target.value))}
                        className="w-16 h-10 text-center border border-slate-200 rounded-xl font-bold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                      />
                      <button 
                        onClick={() => setDecimalPlaces(Math.min(4, decimalPlaces + 1))}
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* ── Security & Access Card ── */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
                  <span className="text-xl">🔒</span>
                  <h3 className="font-extrabold text-slate-800 tracking-wide">Security & Access</h3>
                </div>
                <div className="p-6 space-y-6 flex-1">
                  <SettingRow 
                    checked={enablePasscode} 
                    onChange={setEnablePasscode} 
                    label="Enable Application Passcode" 
                    description="Require a 4-digit PIN every time the application is opened."
                    info="Provides an extra layer of security to prevent unauthorized access." 
                  />
                  
                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${enablePasscode ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="pt-2 pl-4 border-l-2 border-indigo-100 ml-4">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Enter 4-Digit PIN
                      </label>
                      <div className="relative max-w-[200px]">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Lock className="h-4 w-4 text-slate-400" />
                        </div>
                        <input 
                          type="password" 
                          maxLength={4}
                          placeholder="****"
                          value={passcodePin}
                          onChange={e => setPasscodePin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 font-mono font-bold tracking-[0.5em] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all shadow-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* ── Interface Scaling Card ── */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
                <span className="text-xl">👁️</span>
                <h3 className="font-extrabold text-slate-800 tracking-wide">Interface Scaling</h3>
              </div>
              <div className="p-6">
                <div className="max-w-2xl">
                  <h4 className="text-[14px] font-semibold text-slate-700 mb-1">Adjust Application Zoom Level</h4>
                  <p className="text-[13px] text-slate-500 leading-relaxed mb-6">
                    Customize the scale of the entire interface to fit your screen perfectly. This affects all pages.
                  </p>

                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                    <div className="flex items-center gap-6 mb-6">
                      <span className="text-xs font-bold text-slate-500 w-12 text-right">70%</span>
                      <input
                        type="range" min={70} max={150} step={5} value={zoomLevel}
                        onChange={e => setZoomLevel(Number(e.target.value))}
                        className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 hover:accent-indigo-500 transition-colors"
                      />
                      <span className="text-xs font-bold text-slate-500 w-12 text-left">150%</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-8">
                      {[80, 100, 120, 150].map(v => (
                        <button
                          key={v}
                          onClick={() => setZoomLevel(v)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                            v === zoomLevel 
                              ? 'bg-indigo-600 text-white shadow-md' 
                              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-indigo-600'
                          }`}
                        >
                          {v === 100 ? 'Default (100%)' : `${v}%`}
                        </button>
                      ))}
                    </div>

                    <div className="flex justify-end pt-4 border-t border-slate-200">
                      <button
                        onClick={() => document.documentElement.style.zoom = `${zoomLevel}%`}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 flex items-center gap-2 shadow-md"
                      >
                        <Eye className="h-4 w-4" />
                        Apply Scale
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Business Rules & Automation Settings ── */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden mb-12">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xl">⚙️</span>
                  <h3 className="font-extrabold text-slate-800 tracking-wide">Business Rules & Automation Settings</h3>
                </div>
              </div>
              <div className="p-6 bg-slate-50/30">
                <div className="max-w-4xl space-y-4">
                  <SettingRow 
                    checked={gstinNumber} 
                    onChange={setGstinNumber} 
                    label="GSTIN Number" 
                    description="Require GSTIN details while creating or editing parties for GST-compliant transactions."
                    info="When enabled, GSTIN becomes available and can be validated for customers and suppliers." 
                  />
                  <SettingRow 
                    checked={stopSaleOnNegativeStock} 
                    onChange={setStopSaleOnNegativeStock} 
                    label="Stop Sale on Negative Stock" 
                    description="Prevent invoice creation when available stock is less than the quantity being sold."
                    info="If inventory becomes negative, the system blocks the transaction until stock is available." 
                  />
                  <SettingRow 
                    checked={blockNewItemsFromTxn} 
                    onChange={setBlockNewItemsFromTxn} 
                    label="Block New Items from Transaction Form" 
                    description="Allow item creation only from the Inventory module."
                    info="Users cannot create new products while preparing invoices." 
                  />
                  <SettingRow 
                    checked={blockNewPartiesFromTxn} 
                    onChange={setBlockNewPartiesFromTxn} 
                    label="Block New Parties from Transaction Form" 
                    description="Allow customer and supplier creation only from the Party Master."
                    info="Quick customer creation inside invoices will be disabled." 
                  />
                </div>
              </div>
            </div>

          </div>
        )}

        {/* PRINT section */}
        {activeSection === 'PRINT' && (
          <div style={{ padding: 0, margin: '-1px' }}>
            <PrintSettings />
          </div>
        )}

        {/* PROFILE section */}
        {activeSection === 'PROFILE' && (
          <EditProfile
            onCancel={() => setActiveSection('GENERAL')}
            onSaved={() => {}}
          />
        )}

      </div>{/* end main */}
    </div>
  );
}

