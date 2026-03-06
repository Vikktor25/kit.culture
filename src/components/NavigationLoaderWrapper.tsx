"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import GateSplitLoader from "./GateSplitLoader";

export default function NavigationLoaderWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    // We use this key to force React to unmount and remount the GateSplitLoader entirely, 
    // triggering its initial mount animation again.
    const [loaderKey, setLoaderKey] = useState(pathname);

    useEffect(() => {
        // Whenever the pathname changes, update the key to completely re-render the loader component
        setLoaderKey(pathname);
    }, [pathname]);

    return (
        <>
            <GateSplitLoader key={loaderKey} />
            {children}
        </>
    );
}
