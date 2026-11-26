import { Suspense } from "react";
import EssayC from "./EssayC";

export default function Page() {
  return (
    <Suspense>
      <EssayC />
    </Suspense>
  );
}
