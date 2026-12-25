import { useId } from "react"
import type { InputHTMLAttributes } from "react"

import styles from "./styles.module.scss"

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string
    error?: string
    hint?: string
    descriptionLines?: 1 | 2
}
export const Field = ({ label, error, hint, descriptionLines = 1, id, ...props }: FieldProps) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const descriptionId = `${inputId}-description`
    const description = error || hint
    return (
        <div className={styles.Field}>
            <label htmlFor={inputId}>{label}</label>
            <input
                id={inputId}
                {...props}
                aria-invalid={Boolean(error)}
                aria-describedby={description ? descriptionId : undefined}
            />
            {(props.required || description) && (
                <span
                    id={descriptionId}
                    className={styles.Field__Description}
                    data-lines={descriptionLines}
                >
                    {description}
                </span>
            )}
        </div>
    )
}
