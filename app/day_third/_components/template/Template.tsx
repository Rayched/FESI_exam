//Template Components

import ProductHeader from "../organisms/header";

/**
 * Layout이랑 비슷한 역할을 하는 것으로 추측
 */

interface ProductTemplateProps {
    children: React.ReactNode;
};

function ProductTemplate({children}: ProductTemplateProps){
    return (
        <div>
            <ProductHeader />
            <main className="mx-auto max-w-5xl p-6">
                {children}
            </main>
        </div>
    );
};

export default ProductTemplate