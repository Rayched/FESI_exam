"use client";

import { useState } from "react";
import PathItem from "./PathItem";

export type PathData = {
    pathname: string,
    pathvalue: string,
    updateData: string
};

interface PathListProps {
    parents_path: string
    pathdatas: PathData[];
};

export default function PathList({parents_path, pathdatas}: PathListProps){
    return (
        <div className="w-full h-full flex flex-col">
            <ul className="flex-col my-2 px-2">
                {
                    pathdatas.map((data, idx) => {
                        return (
                            <PathItem key={`pathitem_${idx}`} pathvalue={parents_path + data.pathvalue}>
                                {data.pathname}
                            </PathItem>
                        );
                    })
                }
            </ul>
        </div>
    );
}