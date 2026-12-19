import styles from './styles/home-button.module.css';

interface HomePageButtonProps {
    onClick?: () => void
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    text?: string
    variant?: 'primary' | 'secondary' | 'cancel'
    height?: number | string
}

function HomePageButton({
                            onClick,
                            text = 'Book Now',
                            variant = 'primary',
                            type,
                            disabled = false,
                            height,
                        }: HomePageButtonProps) {
    return (
        <button
            data-variant={variant}
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={styles.button}
            style={height !== undefined ? { height } : undefined}
        >
            {text}
        </button>
    )
}

export default HomePageButton