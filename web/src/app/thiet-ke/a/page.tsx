import { Suspense } from "react";
import DesignA from "./DesignA";

export default function Page() {
  return (
    <Suspense>
      <DesignA />
    </Suspense>
  );
}
