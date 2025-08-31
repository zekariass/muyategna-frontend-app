"use client";

import QueryProvider from "@/lib/query/QueryProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
    return <QueryProvider>{children}</QueryProvider>;
}
