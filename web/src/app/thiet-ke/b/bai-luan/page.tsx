import { Suspense } from "react";
import EssayB from "./EssayB";

export default function Page() {
  return (
    <Suspense>
      <EssayB />
    </Suspense>
  );
}
