import React from "react";
import Link from "next/link";

export default function Page() {
  return (
    <div>
      <Link href="/">
        <button className="cursor-pointer bg-gray-200 border-2 rounded-xl p-10 hover:scale-120 hover:bg-green-300 transition-transform ">
          Click Me!
        </button>
      </Link>
    </div>
  );
}
