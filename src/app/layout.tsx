import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Script from 'next/script';
import ProgressBarProvider from "@/components/ProgressBarProvider";
import ErrorBoundary from "@/components/ErrorBoundary";
import InstallApp from "@/components/InstallApp";
import ScrollToTop from "@/components/ScrollToTop";
import VersionUpdateBanner from "@/components/VersionUpdateBanner";
import { getDataBuildInfo } from "@/lib/performance-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-5GWFPEPEW5';
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  // 테스트 사이트: 실서비스(/culture)와 같은 화면이 검색에 중복 노출되지 않도록 색인 제외
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  metadataBase: new URL("https://pyw31337.github.io/culture"),
  title: "Culture Flow - 전국 통합 문화 검색",
  description: "전국 모든 문화 정보를 한눈에 확인하세요.",
  openGraph: {
    title: "Culture Flow",
    siteName: "Culture Flow",
    url: "https://pyw31337.github.io/culture/",
    description: "전국 모든 문화 정보를 한눈에 확인하세요.",
    images: [
      {
        url: "/images/og-image.jpg?v=20261028",
        width: 1200,
        height: 630,
        alt: "Culture Flow Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Culture Flow",
    description: "전국 모든 문화 정보를 한눈에 확인하세요.",
    images: ["/images/og-image.jpg?v=20261028"],
  },
  icons: {
    icon: [
      { url: '/culture/favicon.png?v=20261028', type: 'image/png' },
      { url: '/culture/favicon.ico?v=20261028', sizes: 'any' },
    ],
    apple: '/culture/apple-touch-icon.png?v=20261028',
  },
  manifest: '/culture/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Culture Flow',
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const buildInfo = getDataBuildInfo();

  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://wsrv.nl" crossOrigin="" />
        <link rel="dns-prefetch" href="//wsrv.nl" />
      <link rel="stylesheet" href="https://pyw31337.github.io/lets-sdk/sdk/lds-tokens.css?v=1.0.0" />
<link rel="stylesheet" href="https://pyw31337.github.io/lets-sdk/sdk/lds-base.css?v=1.0.0" />
<script defer src="https://pyw31337.github.io/lets-sdk/sdk/lets-auth.js" />
</head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoSansKr.variable} antialiased`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var localTheme = localStorage.getItem('theme');
                  // Default is Light (:root). We only add .dark if explicitly set.
                  if (localTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());

                gtag('config', '${gaMeasurementId}');
              `}
            </Script>
          </>
        )}
        <ProgressBarProvider>
          <ErrorBoundary>
            {children}
            <InstallApp />
            <VersionUpdateBanner
              currentVersion={buildInfo?.version ?? null}
              currentGeneratedAt={buildInfo?.generatedAt ?? null}
            />
            <ScrollToTop />
          </ErrorBoundary>
        </ProgressBarProvider>
      </body>
    </html>
  );
}
