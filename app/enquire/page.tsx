import { ContactBlock } from "../transform/editorial";
import { Detailed } from "../transform/detailed";
import { live } from "@/lib/delivery";
export const metadata = {
  title: "Discuss your renovation",
  description: "Tell Transform Homes about your project, suburb and plans.",
};
export default function Page() {
  return (
    <>
      <h1 className="sr">Discuss your renovation</h1>
      <ContactBlock />
      <Detailed live={live} />
    </>
  );
}
