"use client";
export default function PrintButton() {
  return <button onClick={() => window.print()} className="btn btn-ghost !py-2">Print</button>;
}
