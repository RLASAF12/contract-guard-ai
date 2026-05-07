import Disclaimer from "@/components/contract/Disclaimer";

export default function About() {
  return (
    <div className="max-w-3xl space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">About Contract Guard AI</h1>
      <p className="text-muted-foreground">
        This project is a Base44 web app for educational contract review. It uses
        the Base44 JavaScript SDK to call your app’s configured AI integration
        when environment variables are set.
      </p>
      <h2 className="text-xl font-semibold">Local development</h2>
      <p className="text-muted-foreground">
        See the repository README for <code>VITE_BASE44_APP_ID</code> and{" "}
        <code>VITE_BASE44_APP_BASE_URL</code>. Without them, the UI still loads and
        shows an offline preview analysis so you can verify the interface.
      </p>
      <Disclaimer />
    </div>
  );
}
