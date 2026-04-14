import Link from "next/link";
import styles from "./login.module.scss"
import { useRouter } from "next/router";
import { useState } from "react";
import { signIn } from "next-auth/react";

const HalamanLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { push, query } = useRouter();
    const callbackUrl: any = query.callbackUrl || "/";
    const [error, setError] = useState("");

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            const res = await signIn("credentials", {
                redirect: false,
                email: (event.target as any).email.value,
                password: (event.target as any).password.value,
                callbackUrl,
            });

            if (!res?.error) {
                setIsLoading(false);
                push(callbackUrl);
            } else {
                setIsLoading(false);
                setError(res.error || "Login failed");
            }
        } catch (error) {
            setIsLoading(false);
            setError("Wrong email or password");
        }
    };

    return (
        <div className={styles.login}>
            {error && <p className={styles.login__error}>{error}</p>}
            <h1 className={styles.login__title}>Halaman Login</h1>

            <div className={styles.login__form}>
                <form onSubmit={handleSubmit}>
                    <div className={styles.login__form__item}>
                        <label htmlFor="email" className={styles.login__form__item__label}>
                            Email
                        </label>
                        <input type="email"
                            id="email" name="email" placeholder="Email" required
                            className={styles.login__form__item__input}
                        />
                    </div>

                    <div className={styles.login__form__item}>
                        <label
                            htmlFor="password"
                            className={styles.login__form__item__label}
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Password"
                            className={styles.login__form__item__input}
                            required
                            minLength={6}
                        />
                    </div>

                    <div className={styles.login__form__item}>
                        <button type="submit" className={styles.login__form__item__button}
                            disabled={isLoading}>
                            {isLoading ? "Loading" : "Login"}
                        </button>
                    </div>

                    <div className={styles.login__form__item}>
                        <button onClick={() => signIn("google", { callbackUrl, redirect: false })}
                            className={styles.login__form__item__button}
                            disabled={isLoading}>
                            {isLoading ? "Loading" : "Sign In with Google"}
                        </button>
                    </div>

                    <div className={styles.login__form__item}>
                        <button onClick={() => signIn("github", { callbackUrl, redirect: false })}
                            className={styles.login__form__item__button}
                            disabled={isLoading}>
                            {isLoading ? "Loading" : "Sign In with Github"}
                        </button>
                    </div>

                    <Link href="/auth/register">Ke Halaman Register</Link>
                </form>
            </div>

        </div>
    )
}
export default HalamanLogin;