import type { ComponentPropsWithRef } from "react"
import { Link } from "react-router"
import type { LinkProps } from "react-router"

import styles from "./styles.module.scss"

type Variant = "primary" | "secondary"
type StyleProps = { variant?: Variant; fullWidth?: boolean }
const buttonClasses = (variant: Variant, fullWidth: boolean, className?: string) =>
    [
        styles.Button,
        variant === "secondary" && styles["Button--Secondary"],
        fullWidth && styles["Button--Full"],
        className,
    ]
        .filter(Boolean)
        .join(" ")

export const Button = ({
    variant = "primary",
    fullWidth = false,
    className,
    type = "button",
    ...props
}: ComponentPropsWithRef<"button"> & StyleProps) => (
    <button type={type} className={buttonClasses(variant, fullWidth, className)} {...props} />
)
export const ButtonLink = ({
    variant = "primary",
    fullWidth = false,
    className,
    ...props
}: LinkProps & StyleProps) => (
    <Link className={buttonClasses(variant, fullWidth, className)} {...props} />
)
