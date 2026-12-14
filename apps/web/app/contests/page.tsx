import { Contests } from "../../components/Contests";

export default function Page(): React.JSX.Element {
  return (
    <main>
      <Contests />
    </main>
  );
}

export const dynamic = "force-dynamic";
