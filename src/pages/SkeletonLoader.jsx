import React from "react";
import { Skeleton } from "../components/ui/skeleton";

export const NoticeSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-10 w-1/4" />
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="p-4 border rounded-lg space-y-3">
          <div className="flex justify-between">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-6 w-1/4" />
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      ))}
    </div>
  </div>
);

export const ChatSkeleton = () => (
  <div className="flex h-[75vh]">
    <div className="w-1/3 border-r p-4 space-y-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center space-x-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-4 w-[100px]" />
          </div>
        </div>
      ))}
    </div>
    <div className="w-2/3 p-4 flex flex-col justify-end space-y-3">
      <Skeleton className="h-12 w-full" />
    </div>
  </div>
);
