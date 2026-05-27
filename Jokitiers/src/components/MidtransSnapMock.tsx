import React, { useState } from 'react';
import { X, Shield, Copy, Check, QrCode, CreditCard, Award, ArrowUpRight, HelpCircle } from 'lucide-react';
import { Transaction } from '../types';

interface MidtransSnapMockProps {
  transaction: Transaction;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

export default function MidtransSnapMock({ transaction, onClose, onPaymentSuccess }: MidtransSnapMockProps) {
  const [copied, setCopied] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulatePayment = async () => {
    setIsSimulating(true);
    try {
      const response = await fetch('/api/payment/simulate-pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: transaction.id, status: 'SUCCESS' }),
      });

      if (response.ok) {
        onPaymentSuccess();
      } else {
        alert('Gagal mensimulasikan pembayaran pada server.');
      }
    } catch (err) {
      console.error(err);
      alert('Terjadi kesalahan jaringan saat simulasi pembayaran.');
    } finally {
      setIsSimulating(false);
    }
  };

  // Determine standard bank or e-wallet names
  const groupLabel = transaction.paymentMethod.includes('va') 
    ? 'Virtual Account Billing' 
    : ['gopay', 'dana', 'qris'].includes(transaction.paymentMethod) 
      ? 'QR Code & E-Wallet' 
      : 'Counter Convenience Store';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" id="midtrans-snap-simulation-overlay">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#1e1530] text-left shadow-2xl animate-fade-in" id="midtrans-dialog-card">
        
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-[#4b3c8f] to-[#1d1233] p-4 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#007aff] text-[10px] font-black text-white px-1 shadow-inner">
              S
            </span>
            <div>
              <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                Midtrans Snap Sandbox
                <span className="rounded bg-red-500/10 border border-red-500/30 px-1.5 py-0.5 text-[8px] text-red-500">SIMULASI</span>
              </h2>
              <p className="text-[10px] text-gray-300 font-medium">Sistem Pembayaran Teraman di Indonesia</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="rounded-lg p-1 text-gray-400 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
            id="close-simulation-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info Banner */}
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2.5 text-xs text-amber-300 font-medium leading-relaxed">
          💡 Mode Integrasi Sandbox Aktif. Anda dapat mensimulasikan pembayaran sukses tanpa memotong dana asli sama sekali.
        </div>

        <div className="p-5 space-y-5">
          {/* Order Details */}
          <div className="space-y-3 rounded-xl bg-[#281a41] p-4 border border-white/5">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Merchant</span>
              <span className="font-extrabold text-[#ef4444] uppercase tracking-wider">JOKITIERS ID</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Nomor Invoice / Order ID</span>
              <span className="font-extrabold text-white font-mono">{transaction.id}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Layanan Game & Item</span>
              <span className="font-extrabold text-gray-200">{transaction.gameName} - {transaction.nominalName}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Target ID / Zone ID</span>
              <span className="font-extrabold text-gray-200 font-mono">
                {transaction.targetId} {transaction.targetZone ? `(${transaction.targetZone})` : ''}
              </span>
            </div>
            
            <hr className="border-white/5 my-2" />

            <div className="flex items-end justify-between">
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-bold block">TOTAL HARGA PENERIMAAN</span>
                <span className="text-[11px] text-gray-400">(Termasuk PPN & Biaya Sistem Admin)</span>
              </div>
              <span className="text-xl font-black text-emerald-400 font-mono">
                Rp {transaction.totalPrice.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          {/* Payment Method Action Panel */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#ef4444]" />
              <span className="text-xs font-black text-white uppercase tracking-wider">{groupLabel}</span>
            </div>

            {/* If there is a VA / Payment Number */}
            {transaction.vaNumber && (
              <div className="rounded-xl border border-white/5 bg-[#140e21] p-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase font-bold font-sans">NOMOR VIRTUAL ACCOUNT / TUJUAN</span>
                  <span className="text-base font-black font-mono text-white tracking-wider">{transaction.vaNumber}</span>
                </div>
                <button
                  onClick={() => handleCopyText(transaction.vaNumber || '')}
                  className="rounded-lg bg-white/5 px-2.5 py-1.5 text-xs font-extrabold text-gray-300 hover:bg-white/10 hover:text-white transition-all flex items-center gap-1 cursor-pointer"
                  id="copy-va-btn"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy ID</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* If there is a QR code (QRIS) */}
            {transaction.qrCodeUrl && (
              <div className="flex flex-col items-center justify-center p-4 bg-[#140e21] rounded-xl border border-white/5">
                <div className="bg-white p-2 rounded-lg shadow-lg relative">
                  {/* Real QR renderer simulation using qrserver */}
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=simulate_pay_${transaction.id}`}
                    alt="Scan QRIS to pay"
                    className="w-40 h-40"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/qris.png';
                    }}
                  />
                  <div className="absolute inset-x-2 bottom-2 bg-red-650 opacity-90"></div>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 font-medium">Buka e-Wallet Anda, pindai QRIS di atas untuk menyelesaikan langkah pengisian.</p>
              </div>
            )}
          </div>

          {/* Simulate Action and Security Guarantee */}
          <div className="pt-2 space-y-3">
            <button
              onClick={handleSimulatePayment}
              disabled={isSimulating}
              className="w-full bg-[#ef4444] hover:bg-red-600 text-white font-black py-3 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm shadow-xl hover:shadow-red-500/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              id="simulate-success-pay-btn"
            >
              <Award className="w-5 h-5 animate-spin" style={{ animationDuration: isSimulating ? '1s' : '0s' }} />
              <span>{isSimulating ? 'Memverifikasi Transaksi...' : 'SIMULASIKAN BAYAR LUNAS (SANDBOX)'}</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-gray-400 text-[10px]">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>Pembayaran terenkripsi aman dilindungi oleh JOKITIERS.</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
