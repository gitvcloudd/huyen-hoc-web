import { Suspense } from "react";
import DesignC from "./DesignC";

export default function Page() {
  return (
    <Suspense>
      <DesignC />
    </Suspense>
  );
}
