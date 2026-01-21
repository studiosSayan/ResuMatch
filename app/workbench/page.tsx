import { Suspense } from "react";
import WorkbenchContent from "../../components/workbench-client";

export default function Workbench() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-peach-light flex items-center justify-center text-deep-blue">Loading Workbench...</div>}>
            <WorkbenchContent />
        </Suspense>
    );
}
