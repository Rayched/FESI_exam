import Link from "next/link";

interface PathItemProps {
    pathvalue: string;
    children: React.ReactNode;
};

export default function PathItem({pathvalue, children}: PathItemProps){
    return (
        <li className="p-3 bg-white-200 hover:bg-gray-100 hover:font-bold">
            <Link href={pathvalue}>{children}</Link>
        </li>
    );
}