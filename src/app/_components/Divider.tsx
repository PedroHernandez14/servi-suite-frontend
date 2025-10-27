"use client";
import { dividerProps } from "./types";

const Divider = ({ className }: dividerProps) => {
  return (
    <div className="flex justify-center w-full">
      <hr className="w-[98%] border-gray/20" />
    </div>
  );
};

export default Divider;
