import { getProductImage } from "@assets/products"

import { Button } from "@components/Button"
import { Field } from "@components/Field"
import { OrderSummary } from "@components/OrderSummary"

import { useCart } from "@hooks/useCart"

import { formatPrice } from "@utils/format"

import { useCheckoutForm } from "./hooks/useCheckoutForm"

import styles from "./styles.module.scss"

export const CheckoutForm = () => {
    const { values, errors, handleChange, handleSubmit } = useCheckoutForm()
    const { count, subtotal, delivery, total, lines } = useCart()
    return (
        <form className={styles.CheckoutForm} onSubmit={handleSubmit} noValidate>
            <div className={styles.CheckoutForm__Fields}>
                <section aria-labelledby="contacts">
                    <h2 id="contacts">КОНТАКТЫ</h2>
                    <div className={styles.CheckoutForm__Contacts}>
                        <Field
                            label="Имя и фамилия"
                            name="name"
                            autoComplete="name"
                            placeholder="Анна Смирнова"
                            required
                            maxLength={100}
                            value={values.name}
                            error={errors.name}
                            onChange={(event) => handleChange("name", event.target.value)}
                        />
                        <Field
                            label="Телефон"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="+7 (___) ___-__-__"
                            descriptionLines={2}
                            required
                            maxLength={25}
                            value={values.phone}
                            error={errors.phone}
                            onChange={(event) => handleChange("phone", event.target.value)}
                        />
                        <Field
                            label="Электронная почта"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="example@mail.ru"
                            required
                            maxLength={150}
                            value={values.email}
                            error={errors.email}
                            onChange={(event) => handleChange("email", event.target.value)}
                        />
                    </div>
                </section>
                <section aria-labelledby="delivery">
                    <h2 id="delivery">ДОСТАВКА</h2>
                    <div className={styles.CheckoutForm__Delivery}>
                        <Field
                            label="Город"
                            name="city"
                            autoComplete="address-level2"
                            placeholder="Москва"
                            required
                            maxLength={100}
                            value={values.city}
                            error={errors.city}
                            onChange={(event) => handleChange("city", event.target.value)}
                        />
                        <Field
                            label="Улица, дом"
                            name="address"
                            autoComplete="address-line1"
                            placeholder="Введите адрес доставки"
                            required
                            maxLength={200}
                            value={values.address}
                            error={errors.address}
                            onChange={(event) => handleChange("address", event.target.value)}
                        />
                        <Field
                            label="Квартира, подъезд"
                            name="apartment"
                            autoComplete="address-line2"
                            placeholder="При необходимости"
                            maxLength={100}
                            value={values.apartment}
                            onChange={(event) => handleChange("apartment", event.target.value)}
                        />
                    </div>
                </section>
                <div className={styles.CheckoutForm__Consent}>
                    <label>
                        <input
                            type="checkbox"
                            name="consent"
                            required
                            checked={values.consent}
                            aria-invalid={Boolean(errors.consent)}
                            aria-describedby={errors.consent ? "consent-error" : undefined}
                            onChange={(event) => handleChange("consent", event.target.checked)}
                        />
                        <span>Согласен на обработку персональных данных</span>
                    </label>
                    <div className={styles.CheckoutForm__ConsentMessage}>
                        {errors.consent && (
                            <p id="consent-error" role="alert">
                                {errors.consent}
                            </p>
                        )}
                    </div>
                </div>
            </div>
            <aside className={styles.CheckoutForm__Summary} aria-label="Сводка с заказом">
                <div className={styles.CheckoutForm__Products}>
                    {lines.map(({ product, item, total: lineTotal }) => (
                        <div
                            key={`${item.productId}-${item.color}`}
                            className={styles.CheckoutForm__Product}
                        >
                            <img src={getProductImage(product.id)} alt={`Диван ${product.name}`} />
                            <div>
                                <h3>{product.name}</h3>
                                <p>
                                    {item.color} · {item.quantity} шт.
                                </p>
                                <strong>{formatPrice(lineTotal)}</strong>
                            </div>
                        </div>
                    ))}
                </div>
                <OrderSummary count={count} subtotal={subtotal} delivery={delivery} total={total}>
                    <Button type="submit" fullWidth>
                        Оформить заказ
                    </Button>
                </OrderSummary>
            </aside>
        </form>
    )
}
