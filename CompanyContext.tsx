import React, { createContext, useContext } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "./AuthContext";

/**
 * CompanyContext - يوفر بيانات الشركة لجميع الصفحات
 * يتم جلب البيانات من قاعدة البيانات مرة واحدة عند تحميل التطبيق
 * ويمكن للمدير تحديثها من صفحة إعدادات الشركة
 */

export interface CompanyInfo {
  id: string;
  companyName: string;
  companyNameEn: string | null;
  slogan: string | null;
  logoUrl: string | null;
  faviconUrl: string | null;
  primaryColor: string | null;
  accentColor: string | null;
  phone: string | null;
  phone2: string | null;
  email: string | null;
  website: string | null;
  address: string | null;
  city: string | null;
  country: string | null;
  licenseNumber: string | null;
  taxNumber: string | null;
  currency: string | null;
  currencySymbol: string | null;
}

interface CompanyContextType {
  company: CompanyInfo | null;
  isLoading: boolean;
  refetch: () => void;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

// القيم الافتراضية عند عدم توفر البيانات
export const DEFAULT_COMPANY: CompanyInfo = {
  id: "default",
  companyName: "شركة ليبيا للخدمات المالية",
  companyNameEn: null,
  slogan: "حلول مالية احترافية موثوقة وآمنة",
  logoUrl: "/images/FEEA4B39-043C-4521-B1BB-AE99E9198AD1(1).png",
  faviconUrl: null,
  primaryColor: "#1E2E3D",
  accentColor: "#C9A34D",
  phone: "0920563695",
  phone2: null,
  email: null,
  website: null,
  address: "صبراته - ليبيا",
  city: "صبراته",
  country: "ليبيا",
  licenseNumber: null,
  taxNumber: null,
  currency: "LYD",
  currencySymbol: "د.ل",
};

export const CompanyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading: authLoading } = useAuth();
  const { data, isLoading, refetch } = trpc.companySettings.get.useQuery(undefined, {
    staleTime: 5 * 60 * 1000, // 5 دقائق
    retry: false,
    enabled: !authLoading && !!user,
  });

  const company = data ?? DEFAULT_COMPANY;

  return (
    <CompanyContext.Provider value={{ company, isLoading, refetch }}>
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error("useCompany must be used within CompanyProvider");
  }
  return context;
};
