import React, { useState, useEffect } from 'react';
import { Lock, X, ShieldAlert, MailCheck } from 'lucide-react';
import { MemberAccount, MemberSession } from '../types/shop';
import {
  ADMIN_EMAIL,
  ADMIN_EMAILS,
  ADMIN_PIN,
  isAuthorizedAdminEmail,
  verifyAdminAccess,
} from '../utils/shopLogic';

interface AdminLoginModalProps {
  isOpen: boolean;
  currentMember: MemberSession | null;
  members: MemberAccount[];
  onClose: () => void;
  onSuccess: (adminEmail: string) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  currentMember,
  members,
  onClose,
  onSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [secret, setSecret] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      // Pre-fill ONLY if the signed-in member is the authorized admin email
      setEmail(
        currentMember && isAuthorizedAdminEmail(currentMember.email) ? currentMember.email : ''
      );
      setSecret('');
      setError('');
    }
  }, [isOpen, currentMember]);

  if (!isOpen) return null;

  const isSignedInAsNonAdmin = Boolean(
    currentMember && !isAuthorizedAdminEmail(currentMember.email)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = verifyAdminAccess(email, secret, members);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError('');
    setSecret('');
    onSuccess(result.adminEmail);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างเข้าสู่ระบบแอดมิน"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-[#4A554C] hover:bg-[#EFECE6] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF4EF] text-[#2D4A36]">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 id="admin-login-title" className="mt-4 text-xl font-bold text-[#1E2620]">
            เข้าสู่ระบบจัดการหลังบ้าน (Admin)
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#556B5B]">
            เพื่อความปลอดภัย ระบบอนุญาตเฉพาะอีเมลผู้ดูแลระบบที่ได้รับสิทธิ์ และต้องลงชื่อเข้าใช้ทุกครั้ง
          </p>
        </div>

        <div className="mt-4 space-y-1.5 rounded-xl border border-[#DCE4DD] bg-[#F7FAF7] px-4 py-3 text-xs text-[#2D4A36]">
          <div className="flex items-start justify-center gap-1.5 font-semibold text-[#1E2620]">
            <MailCheck className="mt-0.5 h-4 w-4 text-[#2D4A36] shrink-0" aria-hidden="true" />
            <span className="text-left sm:text-center">
              อีเมลที่อนุญาต: {ADMIN_EMAILS.join(', ')}
            </span>
          </div>
          <div className="text-center text-[#556B5B]">
            รหัส PIN สำหรับทดสอบระบบ:{' '}
            <strong className="font-bold tracking-widest text-sm text-[#1E2620] tabular-nums">
              {ADMIN_PIN}
            </strong>
          </div>
        </div>

        {isSignedInAsNonAdmin && currentMember && (
          <div
            className="mt-3 flex items-start gap-2 rounded-xl border border-[#F3D1D1] bg-[#FDECEC] px-3.5 py-2.5 text-xs text-[#B91C1C]"
            role="status"
          >
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              บัญชีที่ใช้งานอยู่ (<strong>{currentMember.email}</strong>) ไม่มีสิทธิ์เข้าใช้งานโหมดแอดมิน กรุณายืนยันด้วยอีเมลผู้ดูแลระบบที่ได้รับอนุญาตเท่านั้น
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label htmlFor="admin-email-input" className="block text-xs font-medium text-[#4A554C]">
              อีเมลผู้ดูแลระบบ *
            </label>
            <input
              id="admin-email-input"
              type="email"
              autoFocus={!currentMember || !isAuthorizedAdminEmail(currentMember.email)}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder={ADMIN_EMAIL}
              className="mt-1.5 w-full rounded-xl border border-[#D4CFC4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1E2620] focus:border-[#2D4A36] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-pin-input" className="block text-xs font-medium text-[#4A554C]">
              รหัส PIN แอดมิน (6 หลัก) หรือรหัสผ่านบัญชี *
            </label>
            <input
              id="admin-pin-input"
              type="password"
              autoFocus={Boolean(currentMember && isAuthorizedAdminEmail(currentMember.email))}
              value={secret}
              onChange={(e) => {
                setSecret(e.target.value);
                if (error) setError('');
              }}
              placeholder="กรอกรหัส PIN 6 หลัก หรือรหัสผ่าน"
              className="mt-1.5 w-full rounded-xl border border-[#D4CFC4] bg-[#FAF8F4] px-4 py-3 text-center text-base font-semibold tracking-[0.2em] placeholder:tracking-normal placeholder:text-sm placeholder:font-normal text-[#1E2620] focus:border-[#2D4A36] focus:bg-white focus:outline-none"
            />
            {error && (
              <div className="mt-2 flex items-start gap-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-[#D4CFC4] bg-white px-4 py-2.5 text-sm font-medium text-[#4A554C] hover:bg-[#FAF8F4] transition-colors cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#2D4A36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#233B2B] transition-colors cursor-pointer"
            >
              ยืนยันเข้าสู่ระบบ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
