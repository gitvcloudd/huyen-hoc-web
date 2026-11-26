import { Suspense } from "react";
import DesignB from "./DesignB";

export default function Page() {
  return (
    <Suspense>
      <DesignB />
    </Suspense>
  );
}
