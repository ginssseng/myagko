import { useId } from "react"
import type { InputHTMLAttributes } from "react"

import styles from "./styles.module.scss"

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string
    error?: string
    hint?: string
}
export const Field = ({ label, error, hint, id, ...props }: FieldProps) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const descriptionId = `${inputId}-description`
    return (
        <div className={styles.Field}>
            <label htmlFor={inputId}>{label}</label>
            <input
                id={inputId}
                {...props}
                aria-invalid={Boolean(error)}
                aria-describedby={error || hint ? descriptionId : undefined}
            />
            {error || hint ? (
                <span
                    id={descriptionId}
                    className={error ? styles.Field__Error : styles.Field__Hint}
                >
                    {error || hint}
                </span>
            ) : null}
        </div>
    )
}
