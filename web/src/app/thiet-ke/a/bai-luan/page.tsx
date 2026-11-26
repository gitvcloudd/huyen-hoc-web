import { Suspense } from "react";
import EssayA from "./EssayA";

export default function Page() {
  return (
    <Suspense>
      <EssayA />
    </Suspense>
  );
}
