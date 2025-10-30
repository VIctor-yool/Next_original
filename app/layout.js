import Header from "@/src/Header";
import "./globalThis.css";

traceGlobals;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
