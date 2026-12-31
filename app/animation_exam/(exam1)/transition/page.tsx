import styles from "./transition.module.css"

export default function TransitionPage(){
    return (
        <div className="flex gap-20 items-center">
            <div className={styles.box}>
                css
            </div>
            <div 
                className={`
                    flex items-center 
                    justify-center
                    bg-highlight-color
                    text-white
                    transition-transform
                    w-40
                    h-40
                    duration-500
                    ease-in-out
                    hover:scale-150
                `}
            >
                tailwind
            </div>
        </div>
    );
}