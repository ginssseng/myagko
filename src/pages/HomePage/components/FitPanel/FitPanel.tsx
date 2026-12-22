import { Button } from "@components/Button"

import { useFitPanel } from "./hooks/useFitPanel"

import styles from "./styles.module.scss"

export const FitPanel = () => {
    const { width, error, handleChange, handleSubmit } = useFitPanel()
    return (
        <section id="fit" className={styles.FitPanel} aria-labelledby="fit-title">
            <div className={styles.FitPanel__Text}>
                <h2 id="fit-title">ВПИШЕТСЯ В ДОМ</h2>
                <label htmlFor="fit-width">Укажите свободную ширину стены, см</label>
            </div>
            <form className={styles.FitPanel__Form} onSubmit={handleSubmit} noValidate>
                <input
                    id="fit-width"
                    value={width}
                    inputMode="numeric"
                    placeholder="240"
                    onChange={(event) => handleChange(event.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby="fit-hint"
                />
                <Button type="submit">Подобрать</Button>
            </form>
            <p id="fit-hint" className={error ? styles.FitPanel__Error : styles.FitPanel__Hint}>
                {error || "Сравниваем только ширину модели."}
            </p>
        </section>
    )
}
