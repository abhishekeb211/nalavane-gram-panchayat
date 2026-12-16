import type { Metadata } from "next";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "कर्मचारी विभाग",
  robots: { index: false, follow: false },
};

export default async function StaffLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  return (
    <div className="staff-app">
      <header className="staff-bar">
        <a href="/staff">कर्मचारी विभाग</a>
        <p>स्टेजिंग — उत्पादन सुरक्षा नाही</p>
        {session ? (
          <form method="post" action="/api/staff/logout">
            <button type="submit">बाहेर पडा</button>
          </form>
        ) : (
          <a href="/">सार्वजनिक स्थळ</a>
        )}
      </header>
      <main id="content" className="wrap staff-main">{children}</main>
    </div>
  );
}
