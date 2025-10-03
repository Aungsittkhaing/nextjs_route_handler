import ClientComponentOne from "@/components/ClientComponentOne";
import ServerComponentOne from "@/components/ServerComponentOne";

export default function InterLeavingPage() {
  return (
    <div>
      <h1>InterLeaving Page</h1>
      <ClientComponentOne>
        <ServerComponentOne />
      </ClientComponentOne>
    </div>
  );
}
